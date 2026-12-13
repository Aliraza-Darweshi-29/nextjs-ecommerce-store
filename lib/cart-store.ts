import { create } from "zustand";
import { persist } from "zustand/middleware";

export type CartItem = {
  slug: string;
  title: string;
  priceCents: number;
  image: string;
  stock: number;
  quantity: number;
};

type CartState = {
  items: CartItem[];
  add: (item: Omit<CartItem, "quantity">) => void;
  remove: (slug: string) => void;
  setQuantity: (slug: string, quantity: number) => void;
};

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      add: (item) => {
        if (item.stock < 1) return;
        const found = get().items.find((entry) => entry.slug === item.slug);
        if (found) {
          get().setQuantity(item.slug, found.quantity + 1);
          return;
        }
        set({ items: [...get().items, { ...item, quantity: 1 }] });
      },
      remove: (slug) => set({ items: get().items.filter((entry) => entry.slug !== slug) }),
      setQuantity: (slug, quantity) =>
        set({
          items: get().items.map((entry) =>
            entry.slug === slug
              ? { ...entry, quantity: Math.min(Math.max(quantity, 1), entry.stock) }
              : entry,
          ),
        }),
    }),
    { name: "elxiv-cart" },
  ),
);