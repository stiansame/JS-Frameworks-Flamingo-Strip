"use client";

import { useState } from "react";
import { CloseIcon, MenuIcon } from "@/components/ui/icons";
import { NavLinks, type NavLink } from "@/components/ui/NavLinks";

// Hamburger button and drop-down panel, mobile only. The panel sits under the header.
export function MobileMenu({ links }: { links: readonly NavLink[] }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        type="button"
        className="icon-button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((isOpen) => !isOpen)}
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
            onNavigate={() => setOpen(false)}
          />
        </nav>
      )}
    </div>
  );
}
