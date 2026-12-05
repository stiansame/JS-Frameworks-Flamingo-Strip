import Link from "next/link";
import { CartIcon } from "@/components/ui/icons";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ModeToggle } from "@/features/theme/ModeToggle";

const NAV_LINKS = [
  { href: "/", label: "Shop" },
  { href: "/?deals=1", label: "Deals" },
  { href: "/contact", label: "Contact" },
] as const;

export function Header() {
  return (
    <header className="relative border-b-2 border-primary bg-bg shadow-glow">
      <div className="page-container flex h-16 items-center gap-2 md:h-17 md:gap-6">
        <MobileMenu links={NAV_LINKS} />

        <Link
          href="/"
          className="font-brand text-logo-sm md:text-logo lg:text-h1"
        >
          <span aria-hidden="true" className="mr-1 hidden md:inline">
            🦩
          </span>
          <span className="text-primary">Flamingo</span>
          <span className="text-link">Strip</span>
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex gap-4">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-small text-ink-muted hover:text-link"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <ModeToggle />
          <Link href="/cart" className="icon-button">
            <CartIcon />
            <span className="sr-only">Cart</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
