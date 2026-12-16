import Link from "next/link";

import { db } from "@/lib/prisma";

type Props = {
  category?: string;
  sort?: string;
  q?: string;
};

const styles = {
  nav: "mb-4 flex flex-wrap gap-4 text-sm",
  link: "text-muted",
  activeLink: "font-medium underline underline-offset-4",
};

export async function CategoryLinks({ category, sort, q }: Props) {
  const categories = await db.category.findMany({ orderBy: { name: "asc" } });
  const items = [{ name: "All", slug: undefined }, ...categories];

  return (
    <nav className={styles.nav}>
      {items.map((item) => (
        <Link
          key={item.name}
          href={{
            pathname: "/products",
            query: {
              ...(item.slug && { category: item.slug }),
              ...(sort && { sort }),
              ...(q && { q }),
            },
          }}
          className={item.slug === category ? styles.activeLink : styles.link}
        >
          {item.name}
        </Link>
      ))}
    </nav>
  );
}