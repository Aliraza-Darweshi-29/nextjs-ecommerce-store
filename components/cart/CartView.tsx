"use client";

import Image from "next/image";
import Link from "next/link";
import { useSyncExternalStore } from "react";

import { useCart } from "@/lib/cart-store";

const styles = {
  message: "text-sm text-muted",
  list: "divide-y divide-line",
  row: "flex gap-4 py-4",
  media: "relative size-24 shrink-0 overflow-hidden rounded-tile bg-tile",
  image: "object-contain p-2",
  info: "flex-1",
  title: "font-medium",
  price: "mt-1 text-sm text-muted",
  controls: "mt-3 flex items-center gap-3",
  button:
    "size-8 cursor-pointer rounded-full border border-line disabled:cursor-not-allowed disabled:opacity-40",
  remove: "cursor-pointer text-sm text-danger",
  total: "mt-6 text-right text-xl font-medium",
};

function getItems() {
  return useCart.getState().items;
}

export function CartView() {
  const items = useSyncExternalStore(useCart.subscribe, getItems, () => null);
  const remove = useCart((state) => state.remove);
  const setQuantity = useCart((state) => state.setQuantity);

  if (!items) {
    return <p className={styles.message}>Loading cart...</p>;
  }

  if (items.length === 0) {
    return (
      <p className={styles.message}>
        Your cart is empty. <Link href="/products">Go to shop</Link>
      </p>
    );
  }

  const total = items.reduce(
    (sum, item) => sum + item.priceCents * item.quantity,
    0,
  );

  return (
    <>
      <ul className={styles.list}>
        {items.map((item) => (
          <li key={item.slug} className={styles.row}>
            <div className={styles.media}>
              {item.image && (
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="96px"
                  className={styles.image}
                />
              )}
            </div>
            <div className={styles.info}>
              <Link href={`/products/${item.slug}`} className={styles.title}>
                {item.title}
              </Link>
              <p className={styles.price}>
                ${(item.priceCents / 100).toFixed(2)}
              </p>
              <div className={styles.controls}>
                <button
                  type="button"
                  className={styles.button}
                  onClick={() => setQuantity(item.slug, item.quantity - 1)}
                  disabled={item.quantity <= 1}
                  aria-label="Decrease quantity"
                >
                  −
                </button>
                <span>{item.quantity}</span>
                <button
                  type="button"
                  className={styles.button}
                  onClick={() => setQuantity(item.slug, item.quantity + 1)}
                  disabled={item.quantity >= item.stock}
                  aria-label="Increase quantity"
                >
                  +
                </button>
                <button
                  type="button"
                  className={styles.remove}
                  onClick={() => remove(item.slug)}
                >
                  Remove
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>
      <p className={styles.total}>Total: ${(total / 100).toFixed(2)}</p>
    </>
  );
}
