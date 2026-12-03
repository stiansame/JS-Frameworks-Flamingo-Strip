# Function reference

What every function in the project does and how they relate. Updated with every change.

## How they fit together

```text
RootLayout          html and body for every page, fonts, page title and description
└── ThemeProvider   Strip/Office mode on <html data-mode>, remembered between visits
    └── Home        "/": placeholder heading until the product list is built
```

`app/globals.css` holds the design tokens: colours, glow, font roles and the type scale for Strip mode, with Office mode overrides under `[data-mode="office"]`. The folders `components/ui/`, `lib/` and every feature folder except `features/theme/` are empty so far.

## Functions

| Function        | File                               | What it does                                                                                                                                                                                                                                                                                                                  | Uses                           | Used by                   |
| --------------- | ---------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------ | ------------------------- |
| `RootLayout`    | `app/layout.tsx`                   | Wraps every page in `<html lang="en">` (with `suppressHydrationWarning`, because next-themes sets `data-mode` before React hydrates) and `<body>` with `ThemeProvider`, loads Monoton, Righteous, Outfit and Inter (not preloaded) as CSS variables for the font roles and sets the site title and description (`metadata`).  | `globals.css`, `ThemeProvider` | Next.js (root of the app) |
| `Home`          | `app/page.tsx`                     | The home page on `/`. For now it only shows the heading "Flamingo Strip".                                                                                                                                                                                                                                                     | –                              | Next.js (route `/`)       |
| `ThemeProvider` | `features/theme/ThemeProvider.tsx` | Client component that wraps next-themes with the project settings: sets `data-mode` on `<html>`, allows only `strip` and `office`, starts in Strip and ignores the operating system setting. Remembers the choice in `localStorage` (`theme`) and sets the mode before the page is shown, so it never flashes the wrong mode. | next-themes                    | `RootLayout`              |
