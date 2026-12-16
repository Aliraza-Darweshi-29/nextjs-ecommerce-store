"use client";

import { useActionState } from "react";

import { createProduct } from "@/lib/admin-actions";

type Props = {
  categories: { id: string; name: string }[];
};

const styles = {
  form: "mt-8 flex max-w-xl flex-col gap-5",
  label: "flex flex-col gap-2 text-sm font-medium",
  input:
    "rounded-lg border border-current/20 bg-transparent px-4 py-3 text-base font-normal",
  button:
    "rounded-lg border border-current/20 px-4 py-3 font-medium disabled:opacity-50",
  error: "text-sm text-red-600",
};

export function ProductForm({ categories }: Props) {
  const [state, action, pending] = useActionState(createProduct, undefined);

  return (
    <form action={action} className={styles.form}>
      <label className={styles.label}>
        Title
        <input name="title" required className={styles.input} />
      </label>
      <label className={styles.label}>
        Description
        <textarea
          name="description"
          required
          rows={4}
          className={styles.input}
        />
      </label>
      <label className={styles.label}>
        Price (USD)
        <input
          name="price"
          type="number"
          step="0.01"
          min="0"
          required
          className={styles.input}
        />
      </label>
      <label className={styles.label}>
        Stock
        <input
          name="stock"
          type="number"
          step="1"
          min="0"
          required
          className={styles.input}
        />
      </label>
      <label className={styles.label}>
        Category
        <select name="categoryId" required className={styles.input}>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
      </label>
      <label className={styles.label}>
        Image URL
        <input
          name="image"
          type="url"
          required
          defaultValue="https://cdn.dummyjson.com/product-images/smartphones/oppo-f19-pro-plus/1.webp"
          className={styles.input}
        />
      </label>
      {state && <p className={styles.error}>{state.error}</p>}
      <button disabled={pending} className={styles.button}>
        {pending ? "Saving..." : "Add product"}
      </button>
    </form>
  );
}
