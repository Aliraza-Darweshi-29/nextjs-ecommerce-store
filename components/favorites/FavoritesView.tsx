"use client";

import Image from "next/image";
import Link from "next/link";

import { FavoriteButton } from "@/components/product/FavoriteButton";
import { useFavorites } from "@/lib/favorites-store";

const styles = {
  empty: "mt-8 text-muted",
  list: "mt-8 space-y-6",
  item: "flex items-center gap-6",
  media: "relative size-28 shrink-0 overflow-hidden rounded-tile bg-tile",
  image: "object-contain p-3",
  info: "flex-1",
  title: "text-lg",
  price: "mt-1 text-muted",
};

export function FavoritesView() {
  const items = useFavorites((state) => state.items);

  if (!items.length) {
    return <p className={styles.empty}>No favorites yet.</p>;
  }

  return (
    <ul className={styles.list}>
      {items.map((item) => (
        <li key={item.slug} className={styles.item}>
          <div className={styles.media}>
            {item.image && (
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="112px"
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
          </div>
          <FavoriteButton item={item} />
        </li>
      ))}
    </ul>
  );
}