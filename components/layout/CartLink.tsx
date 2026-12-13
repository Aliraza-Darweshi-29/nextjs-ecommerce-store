"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { ShoppingBag } from "lucide-react";

import { useCart } from "@/lib/cart-store";

type Props = {
  onClick?: () => void;
};

const styles = {
  link: "relative flex size-11 items-center justify-center rounded-full border border-line focus-visible:outline-2 focus-visible:outline-accent",
  icon: "size-5",
  badge:
    "absolute -top-1 -right-1 flex size-5 items-center justify-center rounded-full bg-accent text-[0.625rem] font-medium text-canvas",
};

function getCount() {
  return useCart
    .getState()
    .items.reduce((total, item) => total + item.quantity, 0);
}

export function CartLink({ onClick }: Props) {
  const count = useSyncExternalStore(useCart.subscribe, getCount, () => 0);

  return (
    <Link
      href="/cart"
      className={styles.link}
      onClick={onClick}
      aria-label={`Cart, ${count} items`}
    >
      <ShoppingBag className={styles.icon} aria-hidden />
      {count > 0 && <span className={styles.badge}>{count}</span>}
    </Link>
  );
}
