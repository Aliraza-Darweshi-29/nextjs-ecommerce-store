"use client";

import { useState } from "react";

import { type CartItem, useCart } from "@/lib/cart-store";

type Props = {
  item: Omit<CartItem, "quantity">;
};

const styles = {
  button:
    "cursor-pointer rounded-full bg-accent px-8 py-3 text-sm font-medium text-canvas disabled:cursor-not-allowed disabled:opacity-50",
};

export function AddToCartButton({ item }: Props) {
  const [added, setAdded] = useState(false);
  const add = useCart((state) => state.add);
  const soldOut = item.stock < 1;
  const label = added ? "Added to cart" : "Add to cart";

  function handleClick() {
    add(item);
    setAdded(true);
  }

  return (
    <button
      type="button"
      className={styles.button}
      onClick={handleClick}
      disabled={soldOut}
    >
      {soldOut ? "Out of stock" : label}
    </button>
  );
}
