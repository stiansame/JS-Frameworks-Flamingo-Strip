# 🦩 Flamingo Strip

Online shop for the Noroff JavaScript Frameworks course assignment, built with Next.js and the [Noroff Online Shop API](https://v2.api.noroff.dev/online-shop).

Flamingo Strip is a neon-lit parody shop inspired by 1980s Miami, with a bright Strip mode and a calmer Office mode.

Link to live site: [Flamingo Strip](https://flamingo-strip-js-frameworks.netlify.app/)

## 🛠️ Stack

[![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-0F172A?style=for-the-badge&logo=tailwindcss&logoColor=38BDF8)](https://tailwindcss.com/)
[![Zustand](https://img.shields.io/badge/Zustand-443E38?style=for-the-badge)](https://zustand.docs.pmnd.rs/)
[![React Hook Form](https://img.shields.io/badge/React_Hook_Form-EC5990?style=for-the-badge&logo=reacthookform&logoColor=white)](https://react-hook-form.com/)
[![Zod](https://img.shields.io/badge/Zod-3E67B1?style=for-the-badge&logo=zod&logoColor=white)](https://zod.dev/)
[![Vitest](https://img.shields.io/badge/Vitest-1B1B1F?style=for-the-badge&logo=vitest&logoColor=FCC72B)](https://vitest.dev/)
[![ESLint](https://img.shields.io/badge/ESLint-4B32C3?style=for-the-badge&logo=eslint&logoColor=white)](https://eslint.org/)
[![Prettier](https://img.shields.io/badge/Prettier-1A2B34?style=for-the-badge&logo=prettier&logoColor=F7B93E)](https://prettier.io/)

Next.js App Router with TypeScript in strict mode. Zustand holds the cart only, next-themes switches between Strip and Office mode, and the contact form uses React Hook Form with Zod Mini. Toasts come from sonner.

## 🚀 Run locally

Requires Node.js 20.9 or newer, and npm.

```sh
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## 📋 Commands

| Command                | Purpose                                 |
| ---------------------- | --------------------------------------- |
| `npm run dev`          | Start the development server            |
| `npm run build`        | Create a production build               |
| `npm run start`        | Serve the production build locally      |
| `npm run lint`         | Check the code with ESLint              |
| `npm run format`       | Format all files with Prettier          |
| `npm run format:check` | Check formatting without changing files |
| `npm test`             | Run the Vitest tests once               |
| `npm run test:watch`   | Run the Vitest tests in watch mode      |

## 🎨 Design and resources

- [Style guide](https://www.figma.com/design/2YBbOIxb2jyVxT3TTXfjk4)
- [Sitemap and user flow](https://www.figma.com/board/QwLitAgsE3jmRPD3t0uSw9)

## 📚 Documentation

- [Sources](documentation/Sources.md)
- [Function reference](documentation/Function%20reference.md)
