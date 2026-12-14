"use client";

import { Heart } from "lucide-react";

import { type Favorite, useFavorites } from "@/lib/favorites-store";

type Props = {
  item: Favorite;
};

const styles = {
  button:
    "flex size-12 shrink-0 items-center justify-center rounded-full border border-current/10",
  icon: "size-5",
  iconSaved: "size-5 fill-accent text-accent",
};

export function FavoriteButton({ item }: Props) {
  const { items, toggle } = useFavorites();
  const saved = items.some(({ slug }) => slug === item.slug);

  return (
    <button
      type="button"
      className={styles.button}
      aria-label="Favorite"
      aria-pressed={saved}
      onClick={() => toggle(item)}
    >
      <Heart className={saved ? styles.iconSaved : styles.icon} />
    </button>
  );
}