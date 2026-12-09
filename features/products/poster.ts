// Poster look for product images: Kuwahara smoothing gives flat, painted
// areas and Sobel edge detection adds dark ink outlines. Runs on the GPU
// with WebGL. Rewritten from an AI-generated prototype (Codex) for this project.

const VERTEX_SHADER = `
attribute vec2 aPosition;
varying vec2 vUV;
 
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
  vUV = vec2(aPosition.x + 1.0, 1.0 - aPosition.y) * 0.5;
}`;

const FRAGMENT_SHADER = `
precision mediump float;
 
uniform sampler2D uImage;
uniform vec2 uPixel;
varying vec2 vUV;
 
const int RADIUS = 3;
const float OUTLINE = 0.5;
 
vec3 sampleAt(vec2 offset) {
  return texture2D(uImage, vUV + offset * uPixel).rgb;
}
 
float luminance(vec3 color) {
  return dot(color, vec3(0.2126, 0.7152, 0.0722));
}
 
// Mean colour (rgb) and variance (a) of one corner of the neighbourhood.
vec4 quadrant(vec2 direction) {
  vec3 sum = vec3(0.0);
  vec3 sumSquared = vec3(0.0);
  for (int y = 0; y <= RADIUS; y++) {
    for (int x = 0; x <= RADIUS; x++) {
      vec3 color = sampleAt(vec2(float(x), float(y)) * direction);
      sum += color;
      sumSquared += color * color;
    }
  }
  float count = float((RADIUS + 1) * (RADIUS + 1));
  vec3 mean = sum / count;
  vec3 variance = max(sumSquared / count - mean * mean, 0.0);
  return vec4(mean, variance.r + variance.g + variance.b);
}
 
void main() {
  // Kuwahara: keep the mean of the calmest corner, so edges stay sharp.
  vec4 best = quadrant(vec2(-1.0, -1.0));
  vec4 next = quadrant(vec2(1.0, -1.0));
  if (next.a < best.a) best = next;
  next = quadrant(vec2(-1.0, 1.0));
  if (next.a < best.a) best = next;
  next = quadrant(vec2(1.0, 1.0));
  if (next.a < best.a) best = next;
 
  // Sobel: strong changes in brightness become dark outlines.
  float tl = luminance(sampleAt(vec2(-1.5, -1.5)));
  float t = luminance(sampleAt(vec2(0.0, -1.5)));
  float tr = luminance(sampleAt(vec2(1.5, -1.5)));
  float l = luminance(sampleAt(vec2(-1.5, 0.0)));
  float r = luminance(sampleAt(vec2(1.5, 0.0)));
  float bl = luminance(sampleAt(vec2(-1.5, 1.5)));
  float b = luminance(sampleAt(vec2(0.0, 1.5)));
  float br = luminance(sampleAt(vec2(1.5, 1.5)));
  float gx = (tr + 2.0 * r + br - tl - 2.0 * l - bl) * 0.25;
  float gy = (bl + 2.0 * b + br - tl - 2.0 * t - tr) * 0.25;
  float edge = smoothstep(0.065, 0.19, length(vec2(gx, gy)));
 
  gl_FragColor = vec4(mix(best.rgb, vec3(0.0), edge * OUTLINE), 1.0);
}`;

type Painter = (image: HTMLImageElement) => string;

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) throw new Error("Could not create shader");
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    throw new Error(gl.getShaderInfoLog(shader) ?? "Shader did not compile");
  }
  return shader;
}

// One WebGL context, set up once and reused for every image.
function createPainter(): Painter {
  const canvas = document.createElement("canvas");
  const gl = canvas.getContext("webgl", { preserveDrawingBuffer: true });
  if (!gl) throw new Error("WebGL is not available");

  const program = gl.createProgram();
  gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, VERTEX_SHADER));
  gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    throw new Error(gl.getProgramInfoLog(program) ?? "Program did not link");
  }
  gl.useProgram(program);

  // Two triangles that cover the whole canvas.
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
    gl.STATIC_DRAW,
  );
  const position = gl.getAttribLocation(program, "aPosition");
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

  // WebGL 1 only accepts image sizes that are not powers of two with these settings.
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  const pixel = gl.getUniformLocation(program, "uPixel");

  return (image) => {
    canvas.width = image.naturalWidth;
    canvas.height = image.naturalHeight;
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
    gl.uniform2f(pixel, 1 / canvas.width, 1 / canvas.height);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    return canvas.toDataURL("image/webp");
  };
}

// undefined: not tried yet. null: WebGL is unavailable, so never try again.
let painter: Painter | null | undefined;
const cache = new Map<string, string>();

// Returns the painted image as a data URL, or null if it cannot be painted.
// Then the plain CSS filter stays as the fallback.
export function paintPoster(image: HTMLImageElement): string | null {
  const source = image.currentSrc;
  const cached = cache.get(source);
  if (cached) return cached;

  if (painter === undefined) {
    try {
      painter = createPainter();
    } catch {
      painter = null;
    }
  }
  if (!painter) return null;

  try {
    const poster = painter(image);
    cache.set(source, poster);
    return poster;
  } catch {
    return null;
  }
}
