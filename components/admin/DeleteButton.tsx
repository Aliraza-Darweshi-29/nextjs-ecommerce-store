"use client";

import { useActionState } from "react";

import { deleteProduct } from "@/lib/admin-actions";

type Props = {
  productId: string;
};

const styles = {
  form: "inline",
  button: "ml-4 underline underline-offset-4 text-red-600 disabled:opacity-50",
  error: "ml-2 text-sm text-red-600",
};

export function DeleteButton({ productId }: Props) {
  const [state, action, pending] = useActionState(
    deleteProduct.bind(null, productId),
    undefined,
  );

  return (
    <form
      action={action}
      onSubmit={(event) => {
        if (!confirm("Delete this product?")) event.preventDefault();
      }}
      className={styles.form}
    >
      <button disabled={pending} className={styles.button}>
        Delete
      </button>
      {state && <span className={styles.error}>{state.error}</span>}
    </form>
  );
}