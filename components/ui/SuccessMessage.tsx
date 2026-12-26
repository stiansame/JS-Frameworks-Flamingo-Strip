import Link from "next/link";
import type { ReactNode, Ref } from "react";
import { CheckIcon } from "@/components/ui/icons";

type SuccessMessageProps = {
  title: string;
  children: ReactNode;
  headingRef?: Ref<HTMLHeadingElement>;
};

// Full-page confirmation: check mark, heading, text and a link back to the shop.
// headingRef lets a client component move keyboard focus to the heading.
export function SuccessMessage({
  title,
  children,
  headingRef,
}: SuccessMessageProps) {
  return (
    <div className="page-container flex flex-col items-center py-8 text-center">
      <div className="mb-4 flex size-24 items-center justify-center rounded-full bg-linear-to-b from-deal-end via-deal-mid to-deal-start text-on-primary shadow-glow office:bg-primary office:bg-none">
        <CheckIcon className="size-12" />
      </div>
      <h1 ref={headingRef} tabIndex={-1} className="font-heading text-h2">
        {title}
      </h1>
      <div className="mt-4 mb-5 flex max-w-sm flex-col gap-4">{children}</div>
      <Link
        href="/"
        className="inline-flex min-h-11 items-center rounded-lg bg-primary px-5 text-label font-bold text-on-primary shadow-glow"
      >
        Back to the shop
      </Link>
    </div>
  );
}
