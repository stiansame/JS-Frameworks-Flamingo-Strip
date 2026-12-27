import type { Metadata } from "next";
import { Inter, Monoton, Outfit, Righteous } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { Toaster } from "sonner";
import "./globals.css";
import { Header } from "@/components/ui/Header";
import { Footer } from "@/components/ui/Footer";

// Strip mode fonts
const monoton = Monoton({
  variable: "--font-monoton",
  subsets: ["latin"],
  weight: "400",
});

const righteous = Righteous({
  variable: "--font-righteous",
  subsets: ["latin"],
  weight: "400",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

// Office mode font. Not preloaded, because Strip is the default mode.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  preload: false,
});

export const metadata: Metadata = {
  title: { default: "Flamingo Strip", template: "%s | Flamingo Strip" },
  description: "Get your goods got at Flamingo Strip",
};

/** The frame around every page: fonts, header, `<main>`, footer, toasts and Strip or Office mode. */
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${monoton.variable} ${righteous.variable} ${outfit.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        {/* Hidden until focused with Tab: lets keyboard users jump past the header. */}
        <a
          href="#main"
          className="sr-only rounded-lg bg-surface text-label font-bold text-link focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2"
        >
          Skip to content
        </a>
        <ThemeProvider
          attribute="data-mode"
          themes={["strip", "office"]}
          defaultTheme="strip"
          enableSystem={false}
        >
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
