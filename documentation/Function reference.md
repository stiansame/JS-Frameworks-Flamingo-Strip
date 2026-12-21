# Function reference

What every function in the project does and how they relate. Updated with every change.

## How they fit together

```text
RootLayout              html and body for every page, fonts, page title and description
└── ThemeProvider       Strip/Office mode on <html data-mode>, remembered between visits
    ├── Header          logo, main menu, mode toggle and cart link on every page
    │   ├── NavLinks    menu links with the current page marked (CurrentLinkList ── LinkList)
    │   ├── MobileMenu  hamburger button and drop-down menu below 768px ── NavLinks
    │   ├── ModeToggle  switches between Strip and Office mode
    │   └── icons       CartIcon, MenuIcon, CloseIcon, ComputerIcon, FlamingoIcon (via Icon)
    ├── Home            "/": banner, heading, product count and the grid; "/?deals=1": discounted products only
    │   ├── MidnightBanner
    │   ├── HomeHeading
    │   ├── getProducts ── request ── ApiError   (API answers cached for an hour)
    │   └── ProductGrid
    │       └── ProductCard ── DiscountBadge, Rating, formatPrice, getDiscountPercent
    │           └── PosterImage ── paintPoster ── createPainter ── compile
    ├── Loading         "/" while loading: HomeHeading (via LoadingHeading), ProductGridSkeleton
    ├── ErrorPage       any page that throws: heading, ErrorMessage ── AlertIcon
    └── Footer          copyright and course line on every page
```

`app/globals.css` holds the design tokens: colours, glow, font roles and the type scale for Strip mode, with Office mode overrides under `[data-mode="office"]`. It also holds the card hover shadow (`--shadow-lift`, softer in Office), the sale sticker shadow (`--drop-shadow-sticker`) and the banner colours (`deal-start`, `deal-mid`, `deal-end`, `on-deal`), which are the same in both modes, the `office:` variant, the shared `icon-button` and `page-container` utilities, the `poster-image` utility (stronger colours plus the painted poster in Strip, the plain photo in Office) one focus ring for everything focusable (`:focus-visible`) and a reserved scrollbar gutter, so short pages do not shift sideways. `lib/types.ts` holds the API types (`Product`, `Review`, `ProductImage`, `PaginationMeta`, `ApiResponse`, `ApiErrorResponse`). `lib/price.ts` holds the price helpers, tested in `tests/lib/price.test.ts`. `next.config.ts` allows product images from Unsplash (`*.unsplash.com`), where the API's images are hosted. The feature folders `cart`, `contact` and `search` are empty so far.

## Functions

<!-- prettier-ignore -->
| Function | File | What it does | Uses | Used by |
| --- | --- | --- | --- | --- |
| `RootLayout` | `app/layout.tsx` | Wraps every page in `<html lang="en">` (with `suppressHydrationWarning`, because next-themes sets `data-mode` before React hydrates) and `<body>` with a "Skip to content" link (hidden until focused with Tab, jumps to `<main id="main">`), `ThemeProvider`, `Header`, a shared `<main>` that fills the height between them, and `Footer`, loads Monoton, Righteous, Outfit and Inter (not preloaded) as CSS variables for the font roles and sets the site title and description (`metadata`). | `globals.css`, `ThemeProvider`, `Header`, `Footer` | Next.js (root of the app) |
| `Home` | `app/page.tsx` | The home page. On `/` it shows `MidnightBanner`, the heading "Hot right now", the product count and every product. On `/?deals=1` (Deals in the menu) the banner is hidden and the heading becomes "Midnight Markdown deals" with only discounted products and a "Show all" link back to `/`. Reads `deals` from `searchParams`, so it is rendered per request; the API answer itself is cached for an hour in `request`. If the fetch fails, the error is thrown on to `ErrorPage`. | `getProducts`, `getDiscountPercent`, `MidnightBanner`, `HomeHeading`, `ProductGrid`, `next/link` | Next.js (route `/`) |
| `HomeHeading` | `features/products/HomeHeading.tsx` | The home page's `<h1>`: "Hot right now", or "Midnight Markdown deals" when `showDeals` is true. Shared, so the page and its loading UI always show the same heading. | – | `Home`, `Loading`, `LoadingHeading` |
| `MidnightBanner` | `features/products/MidnightBanner.tsx` | Sale banner in an `<aside>` with "Midnight Markdown" and a "Shop the deals" link to `/?deals=1`. Pink-orange-yellow gradient in both modes. The title is a paragraph, not a heading, because the banner comes before the page's `<h1>`. The link has a dark focus ring, because the cyan one is almost invisible on yellow. | `next/link` | `Home` |
| `Loading` | `app/loading.tsx` | Client component shown by Next.js while the home page loads: the same heading as the page, also on `/?deals=1`, and `ProductGridSkeleton`. Wraps `LoadingHeading` in `Suspense` (required by `useSearchParams`); until the URL is read, it shows "Hot right now". | `LoadingHeading`, `HomeHeading`, `ProductGridSkeleton` | Next.js (loading UI for `/`) |
| `LoadingHeading` | `app/loading.tsx` | Private. Reads `deals` from the URL and shows the matching `HomeHeading`. | `useSearchParams`, `HomeHeading` | `Loading` |
| `ErrorPage` | `app/error.tsx` | Client component (React error boundary) shown when a page throws, for example when the API is down. Shows the heading "Something went wrong" (`<h1>`) and `ErrorMessage`. Replaced by the custom error page in #18. | `ErrorMessage` | Next.js (error UI for every page) |
| `ProductGrid` | `features/products/ProductGrid.tsx` | List of `ProductCard`s in a grid: 2 columns on mobile, 3 from 640px and 4 from 1024px. The first four images load at once, because they are the largest content on the first view. | `ProductCard` | `Home` (later Deals) |
| `ProductGridSkeleton` | `features/products/ProductGrid.tsx` | Eight pulsing placeholder cards with the same grid as `ProductGrid`. Hidden from screen readers; a status text says "Loading products…" instead. The pulse stops for users who prefer reduced motion. | – | `Loading` |
| `ProductCard` | `features/products/ProductCard.tsx` | One product as a link to `/product/<id>`: image (`PosterImage`, empty `alt`, because the title already names the link), title as `<h2>` on one line (cut with … and shown in full on mouse-over), price, struck-through original price and sale sticker when discounted, and rating. On hover the card lifts and zooms slightly (only without reduced motion) and gets a link-coloured border and `shadow-lift`. In Office mode a line separates image and text. | `DiscountBadge`, `Rating`, `formatPrice`, `getDiscountPercent`, `PosterImage`, `next/link` | `ProductGrid` |
| `PosterImage` | `features/products/PosterImage.tsx` | Client component. A `next/image` that, once loaded, paints a poster version of itself and passes it to CSS as `--poster`. The `poster-image` utility shows it in Strip only; Office keeps the original photo. If painting fails, the original photo stays. | `paintPoster`, `next/image` | `ProductCard` |
| `paintPoster` | `features/products/poster.ts` | Returns a poster version of a loaded image as a WebP data URL: flat, painted areas (Kuwahara) with dark outlines (Sobel), drawn on the GPU with WebGL. Remembers each image, so it is painted only once. Returns `null` if WebGL is missing or fails. | `createPainter` | `PosterImage` |
| `createPainter` | `features/products/poster.ts` | Private. Sets up one hidden WebGL canvas, the shader program, a full-screen rectangle and a texture, and returns a function that paints an image with them. Created on first use and shared by all images. | `compile` | `paintPoster` |
| `compile` | `features/products/poster.ts` | Private. Compiles one WebGL shader and throws with the compiler message if it fails. | – | `createPainter` |
| `DiscountBadge` | `components/ui/DiscountBadge.tsx` | Star-shaped sale sticker with the discount in percent, for example "−15%", tilted 15° counter-clockwise. The star is a CSS `clip-path` from the Figma sticker. A drop shadow sits on a wrapper, because `clip-path` would cut a shadow on the star itself. | – | `ProductCard` (later the product page) |
| `Rating` | `components/ui/Rating.tsx` | Stars rounded to the nearest whole star plus the exact rating, or "No ratings yet" for 0. Screen readers hear "Rated 4.6 out of 5". | – | `ProductCard` (later the product page) |
| `ErrorMessage` | `components/ui/ErrorMessage.tsx` | Red-bordered error box with an alert icon. `role="alert"` makes screen readers announce it at once. | `AlertIcon` | `ErrorPage` |
| `ThemeProvider` | `features/theme/ThemeProvider.tsx` | Client component that wraps next-themes with the project settings: sets `data-mode` on `<html>`, allows only `strip` and `office`, starts in Strip and ignores the operating system setting. Remembers the choice in `localStorage` (`theme`) and sets the mode before the page is shown, so it never flashes the wrong mode. | next-themes | `RootLayout` |
| `Header` | `components/ui/Header.tsx` | Server component on every page. Full-width bar with pink bottom line and glow; the content inside keeps the page width. Holds the logo (18px on mobile, 22px from 768px, 34px from 1024px; Twemoji flamingo from `app/icon.svg`, the same file as the favicon, on desktop only), the main menu (Shop, Deals on `/?deals=1`, Contact) from desktop width, the mode toggle and the cart link. Owns the list of menu links. | `NavLinks`, `MobileMenu`, `ModeToggle`, `CartIcon`, `next/link`, `next/image` | `RootLayout` |
| `MobileMenu` | `components/ui/MobileMenu.tsx` | Client component, mobile only. Hamburger button that opens and closes a menu panel under the header (`aria-expanded`, `aria-controls`); the icon switches to a close icon while open. Closes when a link is clicked. | `NavLinks`, `MenuIcon`, `CloseIcon` | `Header` |
| `NavLinks` | `components/ui/NavLinks.tsx` | Client component. The menu links with the current page marked by `aria-current="page"`, shown as link colour plus underline. Wraps `CurrentLinkList` in `Suspense` (required by `useSearchParams`); until the URL is read, the same links show unmarked. Callers pass their own layout classes and an optional click handler. | `CurrentLinkList`, `LinkList` | `Header`, `MobileMenu` |
| `CurrentLinkList` | `components/ui/NavLinks.tsx` | Private. Finds the current link from the URL. `/` and `/?deals=1` share a path, so the `deals` query decides between Shop and Deals. | `usePathname`, `useSearchParams`, `LinkList` | `NavLinks` |
| `LinkList` | `components/ui/NavLinks.tsx` | Private. The `<ul>` of links, marking the one that matches `current`. | `next/link` | `NavLinks`, `CurrentLinkList` |
| `ModeToggle` | `features/theme/ModeToggle.tsx` | Client component. One button that switches between Strip and Office mode. Shows the computer in Strip and the flamingo in Office; CSS (`office:`) picks the icon and the screen reader label, so server and browser render the same HTML. | `useTheme` (next-themes), `ComputerIcon`, `FlamingoIcon` | `Header` |
| `Footer` | `components/ui/Footer.tsx` | Server component on every page. Full-width top line with the copyright year, name and course inside the page width. | – | `RootLayout` |
| `Icon` | `components/ui/icons.tsx` | Private. Shared 24px SVG frame for every icon: stroke 2 in the current text colour, hidden from screen readers because the surrounding button or link carries the name. | – | the icon components |
| `CartIcon`, `MenuIcon`, `CloseIcon`, `ComputerIcon`, `FlamingoIcon`, `AlertIcon` | `components/ui/icons.tsx` | The icons from the Figma style guide. Each accepts normal SVG props, such as `className`. | `Icon` | `Header`, `MobileMenu`, `ModeToggle`, `ErrorMessage` |
| `request` | `lib/api.ts` | Private, generic fetch for every API call. Answers are cached for an hour (`next: { revalidate: 3600 }`). Throws `ApiError` with status 0 when the network fails, and with the API's own message and status when the response is not OK. Otherwise returns the JSON body as the given type. | `ApiError`, `ApiErrorResponse` | `getProducts`, `getProduct` |
| `ApiError` | `lib/api.ts` | Error class with a `status`, so pages can tell "not found" (404) from other failures. | – | `request` |
| `getProducts` | `lib/api.ts` | Fetches all products (`GET /online-shop`) and returns the `data` list. | `request`, `ProductsResponse` | `Home` |
| `getProduct` | `lib/api.ts` | Fetches one product by id (`GET /online-shop/<id>`) and returns it. Throws `ApiError` with status 404 if it does not exist. | `request`, `ProductResponse` | – (product page in #12) |
| `formatPrice` | `lib/price.ts` | Formats an amount as US dollars, for example `$2,079.99`. | `Intl.NumberFormat` | `ProductCard` (later the product page and cart) |
| `getDiscountPercent` | `lib/price.ts` | Whole-number discount in percent from `price` and `discountedPrice`; 0 when not on sale or the price is invalid. | – | `ProductCard`, `Home` (Deals filter) |
