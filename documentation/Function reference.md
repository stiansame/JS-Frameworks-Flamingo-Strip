# Function reference

What every function in the project does and how they relate. Updated with every change.

## How they fit together

```text
RootLayout      html and body for every page, fonts, page title and description
└── Home        "/": placeholder heading until the product list is built
```

`app/globals.css` holds the design tokens: colours, glow, font roles and the type scale for Strip mode, with Office mode overrides under `[data-mode="office"]`. The folders `components/ui/`, `features/` and `lib/` are empty so far.

## Functions

| Function     | File             | What it does                                                                                                                                                                                              | Uses          | Used by                   |
| ------------ | ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------- | ------------------------- |
| `RootLayout` | `app/layout.tsx` | Wraps every page in `<html lang="en">` and `<body>`, loads Monoton, Righteous, Outfit and Inter (not preloaded) as CSS variables for the font roles and sets the site title and description (`metadata`). | `globals.css` | Next.js (root of the app) |
| `Home`       | `app/page.tsx`   | The home page on `/`. For now it only shows the heading "Flamingo Strip".                                                                                                                                 | –             | Next.js (route `/`)       |
