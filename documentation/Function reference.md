# Function reference

What every function in the project does and how they relate. Updated with every change.

## How they fit together

```text
RootLayout              html and body for every page, fonts, page title and description
└── ThemeProvider       Strip/Office mode on <html data-mode>, remembered between visits
    ├── Header          logo, main menu, mode toggle and cart link on every page
    │   ├── MobileMenu  hamburger button and drop-down menu below 768px
    │   ├── ModeToggle  switches between Strip and Office mode
    │   └── icons       CartIcon, MenuIcon, CloseIcon, ComputerIcon, FlamingoIcon (via Icon)
    ├── Home            "/": temporary API check until the product grid is built
    │   └── getProducts ── request ── ApiError
    └── Footer          copyright and course line on every page
```

`app/globals.css` holds the design tokens: colours, glow, font roles and the type scale for Strip mode, with Office mode overrides under `[data-mode="office"]`. It also holds the `office:` variant, the shared `icon-button` and `page-container` utilities and one focus ring for everything focusable (`:focus-visible`). `lib/types.ts` holds the API types (`Product`, `Review`, `ProductImage`, `PaginationMeta`, `ApiResponse`, `ApiErrorResponse`). `lib/price.ts` holds the price helpers, tested in `tests/lib/price.test.ts`. The feature folders `cart`, `contact`, `products` and `search` are empty so far.

## Functions

<!-- prettier-ignore -->
| Function | File | What it does | Uses | Used by |
| --- | --- | --- | --- | --- |
| `RootLayout` | `app/layout.tsx` | Wraps every page in `<html lang="en">` (with `suppressHydrationWarning`, because next-themes sets `data-mode` before React hydrates) and `<body>` with `ThemeProvider`, `Header`, a shared `<main>` that fills the height between them, and `Footer`, loads Monoton, Righteous, Outfit and Inter (not preloaded) as CSS variables for the font roles and sets the site title and description (`metadata`). | `globals.css`, `ThemeProvider`, `Header`, `Footer` | Next.js (root of the app) |
| `Home` | `app/page.tsx` | The home page on `/`. Temporary: fetches all products and shows the count and the first title, to check the API client against the real API. Uses `page-container` for the content width. Replaced by the product grid in #9. | `getProducts` | Next.js (route `/`) |
| `ThemeProvider` | `features/theme/ThemeProvider.tsx` | Client component that wraps next-themes with the project settings: sets `data-mode` on `<html>`, allows only `strip` and `office`, starts in Strip and ignores the operating system setting. Remembers the choice in `localStorage` (`theme`) and sets the mode before the page is shown, so it never flashes the wrong mode. | next-themes | `RootLayout` |
| `Header` | `components/ui/Header.tsx` | Server component on every page. Full-width bar with pink bottom line and glow; the content inside keeps the page width. Holds the logo (flamingo emoji on desktop only), the main menu (Shop, Deals on `/?deals=1`, Contact) from desktop width, the mode toggle and the cart link. Owns the list of menu links. | `MobileMenu`, `ModeToggle`, `CartIcon`, `next/link` | `RootLayout` |
| `MobileMenu` | `components/ui/MobileMenu.tsx` | Client component, mobile only. Hamburger button that opens and closes a menu panel under the header (`aria-expanded`, `aria-controls`); the icon switches to a close icon while open. Closes when a link is clicked. | `MenuIcon`, `CloseIcon`, `next/link` | `Header` |
| `ModeToggle` | `features/theme/ModeToggle.tsx` | Client component. One button that switches between Strip and Office mode. Shows the computer in Strip and the flamingo in Office; CSS (`office:`) picks the icon and the screen reader label, so server and browser render the same HTML. | `useTheme` (next-themes), `ComputerIcon`, `FlamingoIcon` | `Header` |
| `Footer` | `components/ui/Footer.tsx` | Server component on every page. Full-width top line with the copyright year, name and course inside the page width. | – | `RootLayout` |
| `Icon` | `components/ui/icons.tsx` | Private. Shared 24px SVG frame for every icon: stroke 2 in the current text colour, hidden from screen readers because the surrounding button or link carries the name. | – | the icon components |
| `CartIcon`, `MenuIcon`, `CloseIcon`, `ComputerIcon`, `FlamingoIcon` | `components/ui/icons.tsx` | The icons from the Figma style guide. Each accepts normal SVG props, such as `className`. | `Icon` | `Header`, `MobileMenu`, `ModeToggle` |
| `request` | `lib/api.ts` | Private, generic fetch for every API call. Throws `ApiError` with status 0 when the network fails, and with the API's own message and status when the response is not OK. Otherwise returns the JSON body as the given type. | `ApiError`, `ApiErrorResponse` | `getProducts`, `getProduct` |
| `ApiError` | `lib/api.ts` | Error class with a `status`, so pages can tell "not found" (404) from other failures. | – | `request` |
| `getProducts` | `lib/api.ts` | Fetches all products (`GET /online-shop`) and returns the `data` list. | `request`, `ProductsResponse` | `Home` |
| `getProduct` | `lib/api.ts` | Fetches one product by id (`GET /online-shop/<id>`) and returns it. Throws `ApiError` with status 404 if it does not exist. | `request`, `ProductResponse` | – (product page in #12) |
| `formatPrice` | `lib/price.ts` | Formats an amount as US dollars, for example `$2,079.99`. | `Intl.NumberFormat` | – (cards, product page and cart) |
| `getDiscountPercent` | `lib/price.ts` | Whole-number discount in percent from `price` and `discountedPrice`; 0 when not on sale or the price is invalid. | – | – (discount badge and Deals filter) |
