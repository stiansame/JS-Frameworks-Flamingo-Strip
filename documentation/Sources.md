# Sources

Sources and assets used in the Flamingo Strip project, with their overall purpose.

<!-- prettier-ignore -->
| Source / author | Reference | Purpose |
| --- | --- | --- |
| Noroff | JavaScript Frameworks course assignment brief, supplied through the course | Project requirements and deliverables. |
| Noroff API | [Online Shop documentation](https://docs.noroff.dev/docs/v2/basic/online-shop) · [Endpoint](https://v2.api.noroff.dev/online-shop) | Product data for the shop. |
| Unsplash | [Unsplash License](https://unsplash.com/license) | Product photos, linked from the Noroff API. |
| Stian Rostad, FIGMA | [Style guide](https://www.figma.com/design/2YBbOIxb2jyVxT3TTXfjk4) · [Sitemap and user flows](https://www.figma.com/board/QwLitAgsE3jmRPD3t0uSw9) | Colours, typography, components, page sketches, sitemap and user flows. |
| Portfolio 2 by Stian Rostad | [Github Repo](https://github.com/stiansame/portfolio2) | README and documentation layout. |
| Next.js | [Documentation](https://nextjs.org/docs) · [create-next-app](https://nextjs.org/docs/app/api-reference/cli/create-next-app) · [Fonts](https://nextjs.org/docs/app/getting-started/fonts) · [Link](https://nextjs.org/docs/app/api-reference/components/link) · [Image](https://nextjs.org/docs/app/api-reference/components/image) · [loading.js](https://nextjs.org/docs/app/api-reference/file-conventions/loading) · [error.js](https://nextjs.org/docs/app/api-reference/file-conventions/error) · [ISR](https://nextjs.org/docs/app/guides/incremental-static-regeneration) · [Caching (previous model)](https://nextjs.org/docs/app/guides/caching-without-cache-components) · [page searchParams](https://nextjs.org/docs/app/api-reference/file-conventions/page) · [useSearchParams](https://nextjs.org/docs/app/api-reference/functions/use-search-params) · [usePathname](https://nextjs.org/docs/app/api-reference/functions/use-pathname) | Framework, routing, project setup, self-hosted fonts, image optimisation, loading and error UI, data caching, the Deals filter, the current menu link and production builds. |
| React | [Documentation](https://react.dev/learn) | Components, state and user interactions. |
| TypeScript | [Documentation](https://www.typescriptlang.org/docs/) · [noUncheckedIndexedAccess](https://www.typescriptlang.org/tsconfig/#noUncheckedIndexedAccess) | Type safety and compiler settings. |
| Tailwind CSS | [Documentation](https://tailwindcss.com/docs) · [Theme variables](https://tailwindcss.com/docs/theme) · [Custom variants and utilities](https://tailwindcss.com/docs/adding-custom-styles) · [Gradients](https://tailwindcss.com/docs/background-image) · [Drop shadow](https://tailwindcss.com/docs/filter-drop-shadow) | Styling, responsive layouts, design tokens, the `office:` variant and shared utilities. |
| Google Fonts | [Monoton](https://fonts.google.com/specimen/Monoton) · [Righteous](https://fonts.google.com/specimen/Righteous) · [Outfit](https://fonts.google.com/specimen/Outfit) · [Inter](https://fonts.google.com/specimen/Inter) · SIL Open Font License | Brand, heading and body typefaces in Strip mode; Inter for Office mode. |
| W3C / MDN | [WCAG 2.2](https://www.w3.org/TR/WCAG22/) · [:focus-visible](https://developer.mozilla.org/en-US/docs/Web/CSS/:focus-visible) · [aria-expanded](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-expanded) · [aria-current](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-current) · [scrollbar-gutter](https://developer.mozilla.org/en-US/docs/Web/CSS/scrollbar-gutter) · [WCAG 1.4.1 Use of Color](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html) | Contrast checks, focus ring, the accessible mobile menu, the current menu link and a layout that does not shift. |
| OpenAI Codex (AI-generated) | "vice-filter" prototype, generated through ChatGPT/Codex by Stian Rostad, December 2026 (not published) | Starting point for the poster filter on product images. Rewritten for this project: one fixed setting, no sliders and no DOM observers. |
| Image processing | [Kuwahara filter](https://en.wikipedia.org/wiki/Kuwahara_filter) · [Sobel operator](https://en.wikipedia.org/wiki/Sobel_operator) | Techniques behind the poster filter: painted areas and outlines. |
| MDN | [WebGL API](https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API) · [toDataURL](https://developer.mozilla.org/en-US/docs/Web/API/HTMLCanvasElement/toDataURL) · [CSS content](https://developer.mozilla.org/en-US/docs/Web/CSS/content) | Drawing the poster filter on the GPU and showing the result on the image. |
| Zustand | [Documentation](https://zustand.docs.pmnd.rs/) | Cart state. |
| next-themes | [Documentation](https://github.com/pacocoursey/next-themes) | Switching and remembering Strip and Office mode. |
| React Hook Form | [Documentation](https://react-hook-form.com/) · [Resolvers](https://github.com/react-hook-form/resolvers) | Contact form handling and validation. |
| Zod | [Documentation](https://zod.dev/) · [Zod Mini](https://zod.dev/packages/mini) | Form validation schemas. |
| sonner | [Documentation](https://sonner.emilkowal.ski/) | Toast messages. |
| Vitest | [Documentation](https://vitest.dev/guide/) | Automated tests. |
| ESLint | [Documentation](https://eslint.org/docs/latest/) | Code quality checks. |
| Prettier | [Documentation](https://prettier.io/docs/) · [eslint-config-prettier](https://github.com/prettier/eslint-config-prettier) · [prettier-plugin-tailwindcss](https://github.com/tailwindlabs/prettier-plugin-tailwindcss) | Code formatting and Tailwind class sorting. |
| Twemoji | [Flamingo 1f9a9](https://github.com/jdecked/twemoji/blob/main/assets/svg/1f9a9.svg) · Copyright Twitter, Inc. and other contributors · [CC-BY 4.0](https://creativecommons.org/licenses/by/4.0/) | Favicon, Apple touch icon and the flamingo in the logo. The icon sizes and the background on the Apple icon were added for this project. |
| Simple Icons | [Icons](https://simpleicons.org/) · CC0 | Logos in the README stack badges. |
| Shields.io | [Badges](https://shields.io/) | Stack badges in the README. |
