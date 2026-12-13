import Form from "next/form";
import { Search } from "lucide-react";

type Props = {
  onSubmit?: () => void;
};

const styles = {
  form: "flex items-center gap-2 rounded-full border border-line px-4 py-2",
  icon: "size-4 text-muted",
  input: "w-full bg-transparent text-sm outline-none lg:w-48",
};

export function SearchForm({ onSubmit }: Props) {
  return (
    <Form action="/products" className={styles.form} role="search" onSubmit={onSubmit}>
      <Search className={styles.icon} aria-hidden />
      <input
        type="search"
        name="q"
        placeholder="Search products"
        aria-label="Search products"
        className={styles.input}
      />
    </Form>
  );
}