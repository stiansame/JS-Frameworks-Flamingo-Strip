import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

/**
 * Shared frame for every icon: 24px grid, stroke 2, colour from `currentColor`.
 * Icons are decorative. The button or link around them carries the accessible name.
 */
function Icon({ children, ...props }: IconProps) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

/** Shopping cart. */
export function CartIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M3 4h2l2.5 11h11L21 7H6.5" />
      <circle cx="9" cy="19.5" r="1.5" />
      <circle cx="17" cy="19.5" r="1.5" />
    </Icon>
  );
}

/** Three lines, for a closed menu. */
export function MenuIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </Icon>
  );
}

/** A cross, for an open menu. */
export function CloseIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M6 6l12 12M18 6L6 18" />
    </Icon>
  );
}

/** A computer screen, for Office mode. */
export function ComputerIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <path d="M8 21h8M12 17v4" />
    </Icon>
  );
}

/** A flamingo, for Strip mode. */
export function FlamingoIcon(props: IconProps) {
  return (
    <Icon strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="8" cy="4" r="1.8" />
      <path d="M6.3 4.7Q5.4 5.6 5.7 7.3" />
      <path d="M9.6 4.9c2 1.7 1.4 3.7-.1 5.1s-1.1 3.4 1.1 3.6" />
      <path d="M10.6 13.6c.6-3 4.4-4 7.4-3.1l3-1c-.5 3.5-3.5 6-7 6-1.4 0-2.7-.7-3.4-1.9Z" />
      <path d="M15 15.5V22M15 18.5l2.5-1.5v2.5" />
    </Icon>
  );
}

/** An exclamation mark in a circle. */
export function AlertIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 7v6M12 16.5v.5" />
    </Icon>
  );
}

/** A magnifying glass. */
export function SearchIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20l-4-4" />
    </Icon>
  );
}

/** A funnel. */
export function FilterIcon(props: IconProps) {
  return (
    <Icon strokeLinejoin="round" {...props}>
      <path d="M3 5h18l-7 8v6l-4 2v-8z" />
    </Icon>
  );
}

/** An arrow up and an arrow down. */
export function SortIcon(props: IconProps) {
  return (
    <Icon strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M7 4v16M3 8l4-4 4 4M17 20V4M13 16l4 4 4-4" />
    </Icon>
  );
}

/** An arrowhead pointing right. Add `rotate-180` for left. */
export function ChevronIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M9 5l7 7-7 7" />
    </Icon>
  );
}

/** Two upright bars. */
export function PauseIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M9 6v12M15 6v12" />
    </Icon>
  );
}

/** A triangle pointing right. */
export function PlayIcon(props: IconProps) {
  return (
    <Icon strokeLinejoin="round" {...props}>
      <path d="M8 5l11 7-11 7z" />
    </Icon>
  );
}

/** A check mark. */
export function CheckIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M5 12l5 5 9-10" />
    </Icon>
  );
}
