import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import flamingo from "@/app/icon.svg";
import { HeightChart } from "@/components/ui/HeightChart";

type ErrorScreenProps = {
  code: string;
  title: string;
  children: ReactNode;
  retry?: () => void;
};

const BUTTON =
  "inline-flex min-h-11 items-center rounded-lg px-5 text-label font-bold";
const PRIMARY = `${BUTTON} bg-primary text-on-primary shadow-glow`;
const OUTLINED = `${BUTTON} border-2 border-link text-link hover:bg-surface`;

// Full-page error with a police photo of the flamingo, shared by the 404 page and the error page.
// With retry it also shows "Try again", and the flamingo is upside down.
export function ErrorScreen({
  code,
  title,
  children,
  retry,
}: ErrorScreenProps) {
  return (
    <div className="page-container flex flex-col items-center py-8 text-center">
      {/* Hidden from screen readers, because the heading and the text say what happened. */}
      <div
        aria-hidden="true"
        className="relative isolate mb-5 h-68 w-full max-w-80 overflow-hidden rounded-lg border border-line shadow-glow"
      >
        <HeightChart />
        <div className="absolute inset-x-0 -top-16 -z-10 mx-auto size-80 bg-radial from-spotlight to-transparent to-70%" />
        <Image
          src={flamingo}
          alt=""
          className={`absolute inset-x-0 top-4 mx-auto size-40 ${retry ? "rotate-180" : ""}`}
        />
        <div className="absolute inset-x-0 bottom-3 mx-auto w-48 rounded-lg border-2 border-primary bg-sunk p-2">
          <p className="text-label">Flamingo Strip P.D.</p>
          <p className="font-brand text-h1 text-primary office:font-bold">
            {code}
          </p>
        </div>
      </div>

      <div role={retry && "alert"}>
        <h1 className="font-heading text-h2">{title}</h1>
        <p className="mt-4 mb-5 max-w-sm text-balance">{children}</p>
      </div>
      <div className="flex flex-wrap justify-center gap-3">
        {retry && (
          <button type="button" onClick={retry} className={PRIMARY}>
            Try again
          </button>
        )}
        <Link href="/" className={retry ? OUTLINED : PRIMARY}>
          Back to the shop
        </Link>
        <Link href="/contact" className={OUTLINED}>
          Contact us
        </Link>
      </div>
    </div>
  );
}
