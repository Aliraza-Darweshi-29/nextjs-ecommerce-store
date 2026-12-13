import Link from "next/link";

type Props = {
  category?: string;
  sort?: string;
  q?: string;
};

const options = [
  { label: "Top rated", value: "" },
  { label: "Newest", value: "newest" },
  { label: "Price: low to high", value: "price-asc" },
  { label: "Price: high to low", value: "price-desc" },
];

const styles = {
  list: "mb-8 flex flex-wrap gap-2",
  link: "rounded-full border border-raised px-4 py-2 text-sm text-muted",
  linkActive: "rounded-full border border-raised bg-raised px-4 py-2 text-sm font-medium",
};

export function SortLinks({ category, sort = "", q }: Props) {
  function getHref(value: string) {
    const params = new URLSearchParams();
    if (category) params.set("category", category);
    if (q) params.set("q", q);
    if (value) params.set("sort", value);
    return `/products?${params}`;
  }

  return (
    <nav className={styles.list} aria-label="Sort products">
      {options.map((option) => (
        <Link
          key={option.value}
          href={getHref(option.value)}
          className={sort === option.value ? styles.linkActive : styles.link}
        >
          {option.label}
        </Link>
      ))}
    </nav>
  );
}