"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { SearchIcon } from "@/components/ui/icons";
import { WasPrice } from "@/components/ui/WasPrice";
import { searchProducts, splitMatch } from "@/features/search/search";
import { formatPrice, getDiscountPercent } from "@/lib/price";
import type { Product } from "@/lib/types";

/**
 * Live search on the home page. Filters the products the page already has, on every keystroke.
 * The results box is always in the DOM, so screen readers announce its status line when it changes.
 * With an empty field, or after Escape or a click outside, it is visually hidden.
 */
export function ProductSearch({ products }: { products: Product[] }) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const searchRef = useRef<HTMLElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const inputId = useId();
  const term = query.trim();
  const showBox = open && term !== "";
  const hits = searchProducts(products, term);
  const status =
    hits.length === 0
      ? `No products match "${term}"`
      : `${hits.length} ${hits.length === 1 ? "result" : "results"} for "${term}"`;

  // While the box is open, a click or tap anywhere outside the search closes it.
  useEffect(() => {
    if (!open) return;

    /** Closes the box, unless the click or tap was inside the search. */
    function handlePointerDown(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !searchRef.current?.contains(event.target)
      ) {
        setOpen(false);
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [open]);

  return (
    <search
      ref={searchRef}
      className="relative flex-1"
      onKeyDown={(event) => {
        if (event.key !== "Escape") return;
        event.preventDefault(); // Chrome would otherwise empty the field.
        inputRef.current?.focus();
        setOpen(false);
      }}
      onBlur={(event) => {
        // Tab out of the search closes the box. relatedTarget is null on a plain click,
        // which the pointerdown listener handles.
        if (
          event.relatedTarget &&
          !event.currentTarget.contains(event.relatedTarget)
        ) {
          setOpen(false);
        }
      }}
    >
      <label htmlFor={inputId} className="sr-only">
        Search products
      </label>
      <SearchIcon className="pointer-events-none absolute top-3 left-3 text-link office:text-ink-muted" />
      <input
        ref={inputRef}
        id={inputId}
        type="search"
        value={query}
        onChange={(event) => {
          setQuery(event.target.value);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        placeholder="Search products"
        autoComplete="off"
        className="h-12 w-full rounded-lg border-2 border-link bg-sunk pr-4 pl-11 text-body text-ink placeholder:text-ink-muted office:border office:border-line"
      />

      <div
        className={
          showBox
            ? "absolute inset-x-0 top-full z-10 mt-2 dropdown-panel"
            : "sr-only"
        }
      >
        {showBox && hits.length > 0 && (
          <ul>
            {hits.map((product) => (
              <li key={product.id}>
                <SearchHit product={product} term={term} />
              </li>
            ))}
          </ul>
        )}
        <p role="status" className="p-2 text-center text-label text-ink-muted">
          {term && status}
        </p>
      </div>
    </search>
  );
}

/**
 * One hit: thumbnail, title with the match in `<mark>`, price, and for discounted products
 * the original price struck through (plus a sale pill from 640px). Links to the product page.
 */
function SearchHit({ product, term }: { product: Product; term: string }) {
  const { id, title, image, price, discountedPrice } = product;
  const parts = splitMatch(title, term);
  const discount = getDiscountPercent(price, discountedPrice);

  return (
    <Link
      href={`/product/${id}`}
      className="flex items-center gap-3 rounded-lg p-2 text-small hover:bg-line"
    >
      <Image
        src={image.url}
        alt=""
        width={40}
        height={40}
        className="size-10 shrink-0 rounded-lg object-cover product-image"
      />
      <span className="truncate">
        {parts ? (
          <>
            {parts[0]}
            <mark className="bg-transparent font-bold text-link office:text-ink">
              {parts[1]}
            </mark>
            {parts[2]}
          </>
        ) : (
          title
        )}
      </span>
      <span className="ml-auto flex shrink-0 items-baseline gap-2">
        {discount > 0 && (
          <span className="hidden rounded-full bg-sale px-2 text-label font-bold text-on-sale sm:inline">
            −{discount}%<span className="sr-only"> off</span>
          </span>
        )}
        <span className="font-bold text-price">
          {formatPrice(discountedPrice)}
        </span>
        <WasPrice price={price} discountedPrice={discountedPrice} />
      </span>
    </Link>
  );
}
