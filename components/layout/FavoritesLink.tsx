"use client";

import Link from "next/link";
import { Heart } from "lucide-react";

import { useFavorites } from "@/lib/favorites-store";

type Props = {
  onClick?: () => void;
};

const styles = {
  link: "relative flex size-11 items-center justify-center rounded-full border border-line focus-visible:outline-2 focus-visible:outline-accent",
  icon: "size-5",
  badge:
    "absolute -top-1 -right-1 flex size-5 items-center justify-center rounded-full bg-accent text-[0.625rem] font-medium text-canvas",
};

export function FavoritesLink({ onClick }: Props) {
  const count = useFavorites((state) => state.items.length);

  return (
    <Link
      href="/favorites"
      className={styles.link}
      onClick={onClick}
      aria-label={`Favorites, ${count} items`}
    >
      <Heart className={styles.icon} aria-hidden />
      {count > 0 && <span className={styles.badge}>{count}</span>}
    </Link>
  );
}