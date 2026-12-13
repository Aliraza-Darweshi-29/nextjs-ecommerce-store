import { cacheLife } from "next/cache";
import Link from "next/link";

import { Hero } from "@/components/home/Hero";
import { CategoryTiles } from "@/components/home/CategoryTiles";
import { Container } from "@/components/layout/Container";
import { ProductGrid } from "@/components/product/ProductGrid";
import { db } from "@/lib/prisma";
import { Banner } from "@/components/home/Banner";

const styles = {
  section: "py-16 lg:py-24",
  head: "mb-8 flex items-end justify-between lg:mb-12",
  title: "text-2xl font-medium lg:text-3xl",
  link: "text-sm text-muted transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
};

export default async function Home() {
  "use cache";
  cacheLife("hours");

  const products = await db.product.findMany({
    include: { category: true },
    orderBy: { rating: "desc" },
    take: 8,
  });

  return (
    <main>
      <Hero />
      <CategoryTiles />
      <Container className={styles.section}>
        <div className={styles.head}>
          <h2 className={styles.title}>Featured</h2>
          <Link href="/products" className={styles.link}>
            View all
          </Link>
        </div>
        <ProductGrid products={products} />
      </Container>
      <Banner />
    </main>
  );
}
