import Link from "next/link";
import {
  Headphones,
  Laptop,
  Package,
  Smartphone,
  Tablet,
  Watch,
  type LucideIcon,
} from "lucide-react";

import { Container } from "@/components/layout/Container";
import { db } from "@/lib/prisma";

const ICONS: Record<string, LucideIcon> = {
  smartphones: Smartphone,
  laptops: Laptop,
  tablets: Tablet,
  watches: Watch,
  accessories: Headphones,
};

const styles = {
  grid: "grid grid-cols-2 gap-4 pt-8 lg:grid-cols-5 lg:gap-6",
  tile: "flex flex-col items-center gap-3 rounded-card border border-line bg-surface py-8 transition-colors duration-150 ease-soft hover:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
  icon: "size-8 text-accent",
  name: "text-sm font-medium",
};

export async function CategoryTiles() {
  const categories = await db.category.findMany({ orderBy: { name: "asc" } });

  return (
    <Container className={styles.grid}>
      {categories.map((category) => {
        const Icon = ICONS[category.slug] ?? Package;

        return (
          <Link
            key={category.id}
            href={`/products?category=${category.slug}`}
            className={styles.tile}
          >
            <Icon className={styles.icon} aria-hidden />
            <span className={styles.name}>{category.name}</span>
          </Link>
        );
      })}
    </Container>
  );
}
