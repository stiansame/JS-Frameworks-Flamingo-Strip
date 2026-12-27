"use client";

import { useEffect, useState } from "react";
import { CloseIcon, MenuIcon } from "@/components/ui/icons";
import { NavLinks, type NavLink } from "@/components/ui/NavLinks";

/** Hamburger button and drop-down panel, mobile only. The panel sits under the header. */
export function MobileMenu({ links }: { links: readonly NavLink[] }) {
  const [open, setOpen] = useState(false);

  // While the menu is open, any click closes it: a menu link, the logo, the cart or outside.
  useEffect(() => {
    if (!open) return;
    /** Closes the menu. */
    const close = () => setOpen(false);
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        className="icon-button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen(!open)}
      >
        {open ? <CloseIcon /> : <MenuIcon />}
        <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
      </button>
      {open && (
        <nav
          id="mobile-menu"
          aria-label="Main"
          className="absolute inset-x-0 top-full border-b-2 border-primary bg-surface px-4"
        >
          <NavLinks
            links={links}
            className="divide-y divide-line"
            linkClassName="block py-3"
          />
        </nav>
      )}
    </div>
  );
}
