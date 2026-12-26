import { afterEach, expect, it, vi } from "vitest";
import { getProduct } from "@/lib/api";

afterEach(() => vi.unstubAllGlobals());

// The product page shows the 404 page or the error page based on this status.
it("throws an ApiError with the status when the API answers with an error", async () => {
  vi.stubGlobal("fetch", async () => new Response(null, { status: 404 }));

  await expect(getProduct("unknown")).rejects.toMatchObject({
    name: "ApiError",
    status: 404,
  });
});
