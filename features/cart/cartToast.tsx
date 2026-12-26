import Link from "next/link";
import { toast } from "sonner";

/** The one toast in the shop: says which product was added to or removed from the cart. */
export function showCartToast(title: string, action: "added" | "removed") {
  const added = action === "added";
  const show = added ? toast.success : toast.error;

  show(
    <>
      <strong>{title}</strong> {added ? "added to" : "removed from"} cart
    </>,
    {
      action: added && (
        <Link href="/cart" className="font-bold text-link underline">
          View cart
        </Link>
      ),
      // Without sonner's own look, so the colours follow Strip and Office mode.
      unstyled: true,
      classNames: {
        toast: `flex w-full items-center gap-3 rounded-lg border-2 bg-surface px-4 py-3 font-body text-small text-ink ${added ? "border-ok" : "border-err"}`,
        icon: added ? "text-ok" : "text-err",
        content: "flex-1",
      },
    },
  );
}
