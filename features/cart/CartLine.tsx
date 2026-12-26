import Image from "next/image";
import { useCartStore, type CartItem } from "@/features/cart/cartStore";
import { showCartToast } from "@/features/cart/cartToast";
import { QuantitySelector } from "@/features/products/QuantitySelector";
import { formatPrice } from "@/lib/price";

// One product in the cart: image, title, price, quantity, line total and Remove.
// On mobile the total and Remove get their own row below.
export function CartLine({
  item,
  onRemove,
}: {
  item: CartItem;
  onRemove: () => void;
}) {
  const { id, title, image, price, discountedPrice, quantity } = item;
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);

  function handleRemove() {
    removeItem(id);
    showCartToast(title, "removed");
    onRemove();
  }

  return (
    <li className="grid grid-cols-[4rem_1fr] items-center gap-x-4 gap-y-2 rounded-lg border border-line bg-surface p-3 md:grid-cols-[5.25rem_1fr_auto]">
      <Image
        src={image.url}
        alt=""
        width={84}
        height={84}
        className="aspect-square w-full rounded-lg object-cover product-image"
      />

      <div className="min-w-0">
        <h2 title={title} className="truncate text-body font-bold">
          {title}
        </h2>
        <p className="mb-2 flex items-baseline gap-2 text-small">
          <span className="font-bold text-price">
            {formatPrice(discountedPrice)}
          </span>
          {discountedPrice < price && (
            <span className="text-ink-muted line-through">
              <span className="sr-only">Was </span>
              {formatPrice(price)}
            </span>
          )}
        </p>
        <QuantitySelector
          quantity={quantity}
          onChange={(newQuantity) => updateQuantity(id, newQuantity)}
        />
      </div>

      <div className="col-span-full flex items-center justify-between md:col-auto md:flex-col md:items-end">
        <p className="text-card font-bold text-price">
          <span className="sr-only">Line total </span>
          {formatPrice(discountedPrice * quantity)}
        </p>
        <button
          type="button"
          onClick={handleRemove}
          className="min-h-11 text-label font-bold text-err hover:underline"
        >
          Remove<span className="sr-only"> {title}</span>
        </button>
      </div>
    </li>
  );
}
