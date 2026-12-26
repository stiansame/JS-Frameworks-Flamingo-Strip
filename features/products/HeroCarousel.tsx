"use client";

import Image from "next/image";
import Link from "next/link";
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
} from "react";
import { DiscountBadge } from "@/components/ui/DiscountBadge";
import { ChevronIcon, PauseIcon, PlayIcon } from "@/components/ui/icons";
import { formatPrice, getDiscountPercent } from "@/lib/price";
import type { Product } from "@/lib/types";

const ROTATE_MS = 5000;
const MIN_SWIPE_PX = 40;
const HEIGHT_CHART = ["7'0", "6'0", "5'0", "4'0", "3'0"];

type SlideProps = { product: Product; active: boolean };

// One product against the height chart. Grey until it is its turn in the spotlight.
function Suspect({ product, active }: SlideProps) {
  const { id, title, image, price, discountedPrice } = product;
  const discount = getDiscountPercent(price, discountedPrice);

  return (
    <li
      data-active={active}
      className="relative h-3/5 w-16 flex-none transition-all duration-500 ease-out before:absolute before:-inset-24 before:-z-10 before:bg-radial before:from-spotlight before:to-transparent before:to-70% before:opacity-0 before:transition-opacity before:duration-500 odd:h-1/2 data-[active=true]:h-5/6 data-[active=true]:w-40 data-[active=true]:before:opacity-100 motion-reduce:transition-none md:max-w-60 md:flex-1 md:data-[active=true]:flex-[2.25]"
    >
      <Link
        href={`/product/${id}`}
        className="block h-full border-4 border-b-0 border-white"
      >
        <Image
          src={image.url}
          alt={title}
          width={300}
          height={300}
          loading="eager"
          className={`size-full object-cover transition duration-500 ${active ? "product-image" : "brightness-75 grayscale"}`}
        />
        {active && discount > 0 && (
          <span className="absolute -top-6 -left-6">
            <DiscountBadge percent={discount} />
          </span>
        )}
      </Link>
    </li>
  );
}

// Title, price and description of one product. inert keeps the hidden ones away from keyboard and screen readers.
function Placard({ product, active }: SlideProps) {
  const { id, title, description, price, discountedPrice } = product;

  return (
    <li inert={!active} className="w-full flex-none">
      <Link
        href={`/product/${id}`}
        className="flex h-full flex-col justify-center gap-2 p-4 -outline-offset-4 md:gap-3 lg:pr-18 lg:pl-8"
      >
        <span className="font-heading text-h2 text-shadow-neon md:text-hero office:text-shadow-none">
          {title}
        </span>
        <span className="flex items-baseline gap-2">
          <span className="text-h3 font-bold text-price">
            {formatPrice(discountedPrice)}
          </span>
          {discountedPrice < price && (
            <span className="text-small text-ink-muted line-through">
              <span className="sr-only">Was </span>
              {formatPrice(price)}
            </span>
          )}
        </span>
        <span>{description}</span>
      </Link>
    </li>
  );
}

// The hero on the home page: a police line-up of the given products, one at a time in the spotlight.
// Changes every 5 seconds, unless paused, hovered, focused with the keyboard or reduced motion is on.
export function HeroCarousel({ products }: { products: Product[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [held, setHeld] = useState(false);
  const swipeStart = useRef<number | null>(null);
  const count = products.length;
  const rotating = !paused && !held && count > 1;

  // index is a dependency, so every change of product starts a new 5 seconds.
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!rotating || reduced.matches) return;
    const timer = setTimeout(() => setIndex((index + 1) % count), ROTATE_MS);
    return () => clearTimeout(timer);
  }, [index, rotating, count]);

  // step is 1 for the next product and -1 for the previous. Goes round at both ends.
  function move(step: number) {
    setIndex((current) => (current + step + count) % count);
  }

  // touch-pan-y leaves vertical scrolling to the browser, so only sideways swipes end up here.
  function handlePointerUp(event: PointerEvent) {
    if (swipeStart.current === null) return;
    const distance = event.clientX - swipeStart.current;
    swipeStart.current = null;
    if (Math.abs(distance) >= MIN_SWIPE_PX) move(distance < 0 ? 1 : -1);
  }

  const chevron =
    "absolute top-34 z-10 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-lg border border-line bg-bg text-link hover:border-link md:top-44";

  return (
    <section
      aria-label="Top rated products"
      aria-roledescription="carousel"
      className="relative mb-6 touch-pan-y overflow-hidden rounded-lg border border-line bg-surface"
      onPointerEnter={() => setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={(event) => setHeld(event.target.matches(":focus-visible"))}
      onBlur={() => setHeld(false)}
      onPointerDown={(event) => {
        swipeStart.current =
          event.pointerType === "touch" && count > 1 ? event.clientX : null;
      }}
      onPointerUp={handlePointerUp}
    >
      <div className="lg:grid lg:grid-cols-[3fr_2fr]">
        <div className="relative isolate h-68 overflow-hidden bg-wall md:h-88">
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-20 flex flex-col justify-around text-small font-bold text-on-wall"
          >
            {HEIGHT_CHART.map((height) => (
              <span key={height} className="border-b border-on-wall/40 pl-3">
                {height}
              </span>
            ))}
          </div>
          {/* Mobile: the row slides so the active product is centred. Each step is 64px plus the 8px gap. */}
          <ul
            style={{ "--index": index } as CSSProperties}
            className="absolute inset-y-0 left-1/2 flex translate-x-[calc(var(--index)*-4.5rem-5rem)] items-end gap-2 transition-transform duration-500 ease-out motion-reduce:transition-none md:inset-x-18 md:translate-x-0 md:justify-center"
          >
            {products.map((product, i) => (
              <Suspect
                key={product.id}
                product={product}
                active={i === index}
              />
            ))}
          </ul>
        </div>
        <div className="overflow-hidden">
          <ul
            style={{ transform: `translateX(-${index * 100}%)` }}
            className="flex h-full transition-transform duration-500 ease-out motion-reduce:transition-none"
          >
            {products.map((product, i) => (
              <Placard
                key={product.id}
                product={product}
                active={i === index}
              />
            ))}
          </ul>
        </div>
      </div>
      {count > 1 && (
        <>
          <button
            type="button"
            aria-label="Previous product"
            onClick={() => move(-1)}
            className={`${chevron} left-3`}
          >
            <ChevronIcon className="rotate-180" />
          </button>
          <button
            type="button"
            aria-label="Next product"
            onClick={() => move(1)}
            className={`${chevron} right-3`}
          >
            <ChevronIcon />
          </button>
          <div className="flex min-h-11 items-center justify-center text-small font-bold">
            <button
              type="button"
              aria-label={paused ? "Start rotation" : "Pause rotation"}
              onClick={() => setPaused(!paused)}
              className="inline-flex size-11 items-center justify-center text-link motion-reduce:hidden"
            >
              {paused ? <PlayIcon /> : <PauseIcon />}
            </button>
            {/* Read aloud when the user changes product, but not while the carousel rotates by itself. */}
            <p aria-live={rotating ? "off" : "polite"}>
              {index + 1} / {count}
              <span className="sr-only">: {products[index]?.title}</span>
            </p>
          </div>
        </>
      )}
    </section>
  );
}
