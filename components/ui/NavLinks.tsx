"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense } from "react";

export type NavLink = {
  href: string;
  label: string;
};

type NavLinksProps = {
  links: readonly NavLink[];
  className?: string;
  linkClassName?: string;
  onNavigate?: () => void;
};

// The list itself. current is the href of the page we are on, or null while unknown.
function LinkList({
  links,
  className,
  linkClassName,
  onNavigate,
  current,
}: NavLinksProps & { current: string | null }) {
  return (
    <ul className={className}>
      {links.map((link) => (
        <li key={link.href}>
          <Link
            href={link.href}
            aria-current={link.href === current ? "page" : undefined}
            className={`decoration-2 underline-offset-8 aria-[current=page]:text-link aria-[current=page]:underline ${linkClassName ?? ""}`}
            onClick={onNavigate}
          >
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

// Finds the current link from the URL. "/" and "/?deals=1" share a path, so the query decides.
function CurrentLinkList(props: NavLinksProps) {
  const pathname = usePathname();
  const showDeals = useSearchParams().get("deals") === "1";
  const current = pathname === "/" && showDeals ? "/?deals=1" : pathname;
  return <LinkList {...props} current={current} />;
}

// Menu links with the current page marked. Shared by Header and MobileMenu.
// useSearchParams needs Suspense; until the URL is read, the same links show unmarked.
export function NavLinks(props: NavLinksProps) {
  return (
    <Suspense fallback={<LinkList {...props} current={null} />}>
      <CurrentLinkList {...props} />
    </Suspense>
  );
}
