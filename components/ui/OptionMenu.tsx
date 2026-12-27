import Link from "next/link";
import type { ReactNode } from "react";

export type MenuOption = {
  label: string;
  href: string;
  selected: boolean;
};

type OptionMenuProps = {
  id: string;
  label: string;
  icon: ReactNode;
  options: MenuOption[];
};

/**
 * Icon button that opens a menu of links. Uses the HTML popover, so the browser handles
 * opening, closing on Escape or a click outside, and `aria-expanded`. No client JavaScript.
 * CSS anchor positioning places the menu under the button, right-aligned.
 */
export function OptionMenu({ id, label, icon, options }: OptionMenuProps) {
  const anchor = `--${id}`;

  return (
    <>
      <button
        type="button"
        popoverTarget={id}
        style={{ anchorName: anchor }}
        className="inline-flex size-12 shrink-0 items-center justify-center rounded-lg border-2 border-link bg-sunk text-link hover:bg-surface office:border office:border-line"
      >
        {icon}
        <span className="sr-only">{label}</span>
      </button>

      <div
        id={id}
        popover="auto"
        style={{ positionAnchor: anchor, positionArea: "bottom span-left" }}
        className="inset-auto m-0 mt-2 min-w-48 dropdown-panel"
      >
        <p className="px-3 pt-1 pb-2 text-label text-ink-muted">{label}</p>
        <ul>
          {options.map((option) => (
            <li key={option.label}>
              <Link
                href={option.href}
                aria-current={option.selected ? "true" : undefined}
                className="block rounded-lg px-3 py-2 text-small decoration-2 underline-offset-4 hover:bg-line aria-[current=true]:font-bold aria-[current=true]:text-link aria-[current=true]:underline"
              >
                {option.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
