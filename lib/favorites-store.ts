import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Favorite = {
  slug: string;
  title: string;
  priceCents: number;
  image: string;
};

type FavoritesState = {
  items: Favorite[];
  toggle: (item: Favorite) => void;
};

export const useFavorites = create<FavoritesState>()(
  persist(
    (set) => ({
      items: [],
      toggle: (item) =>
        set(({ items }) => {
          const saved = items.some(({ slug }) => slug === item.slug);

          return {
            items: saved
              ? items.filter(({ slug }) => slug !== item.slug)
              : [...items, item],
          };
        }),
    }),
    { name: "favorites" }
  )
);