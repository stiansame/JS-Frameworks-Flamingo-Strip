import Image from "next/image";
import Link from "next/link";
import flamingo from "@/app/icon.svg";
import { CartIcon } from "@/components/ui/icons";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { NavLinks } from "@/components/ui/NavLinks";
import { CartCount } from "@/features/cart/CartCount";
import { ModeToggle } from "@/features/theme/ModeToggle";

const NAV_LINKS = [
  { href: "/", label: "Shop" },
  { href: "/?deals=1", label: "Deals" },
  { href: "/contact", label: "Contact" },
] as const;

/** The top of every page: logo, menu, mode toggle and cart link. Stays in place while the page scrolls. */
export function Header() {
  // z-20 keeps it above the search field and the hero.
  return (
    <header className="sticky top-0 z-20 border-b-2 border-primary bg-bg shadow-glow">
      <div className="page-container flex h-16 items-center gap-2 md:h-17 md:gap-6">
        <MobileMenu links={NAV_LINKS} />

        <Link
          href="/"
          className="font-brand text-logo-sm md:text-logo lg:text-h1"
        >
          <Image
            src={flamingo}
            alt=""
            className="mr-1 hidden size-[1em] align-[-0.1em] md:inline-block"
          />
          <span className="text-primary">Flamingo</span>
          <span className="text-link">Strip</span>
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <NavLinks
            links={NAV_LINKS}
            className="flex gap-4"
            linkClassName="text-small text-ink-muted hover:text-link"
          />
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <ModeToggle />
          <Link href="/cart" className="relative icon-button">
            <CartIcon />
            <span className="sr-only">Cart </span>
            <CartCount />
          </Link>
        </div>
      </div>
    </header>
  );
}
