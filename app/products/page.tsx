import { Suspense } from "react";
import { cacheLife } from "next/cache";

import { Container } from "@/components/layout/Container";
import { ProductGrid } from "@/components/product/ProductGrid";
import { SortLinks } from "@/components/product/SortLinks";
import { db } from "@/lib/prisma";
import { CategoryLinks } from "@/components/product/CategoryLinks";

type Props = {
  searchParams: Promise<{
    category?: string | string[];
    sort?: string | string[];
    q?: string | string[];
  }>;
};

export const metadata = {
  title: "Products",
  description:
    "Browse our curated collection of premium devices. Filter by category, sort by price or rating, and find your next favorite.",
};

const styles = {
  section: "py-12 lg:py-16",
  title: "mb-8 text-3xl font-medium lg:mb-12 lg:text-4xl",
  message: "text-sm text-muted",
  skeletonGrid: "grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-8",
  skeletonCard: "aspect-3/4 animate-pulse rounded-card bg-raised",
};

function Skeleton() {
  return (
    <div className={styles.skeletonGrid} aria-label="Loading products">
      {Array.from({ length: 8 }, (_, index) => (
        <div key={index} className={styles.skeletonCard} />
      ))}
    </div>
  );
}

async function ProductResults({
  category,
  sort,
  q,
}: {
  category?: string;
  sort?: string;
  q?: string;
}) {
  "use cache";
  cacheLife("hours");

  const products = await db.product.findMany({
    where: {
      category: category ? { slug: category } : undefined,
      title: q ? { contains: q, mode: "insensitive" } : undefined,
    },
    include: { category: true },
    orderBy:
      sort === "newest"
        ? { createdAt: "desc" }
        : sort === "price-asc"
          ? { priceCents: "asc" }
          : sort === "price-desc"
            ? { priceCents: "desc" }
            : { rating: "desc" },
  });

  if (products.length === 0) {
    return <p className={styles.message}>No products found.</p>;
  }

  return <ProductGrid products={products} />;
}

async function ProductList({ searchParams }: Props) {
  const { category, sort, q } = await searchParams;
  const activeCategory = typeof category === "string" ? category : undefined;
  const activeSort = typeof sort === "string" ? sort : undefined;
  const activeQuery = typeof q === "string" ? q : undefined;

  return (
    <>
      <CategoryLinks
        category={activeCategory}
        sort={activeSort}
        q={activeQuery}
      />
      <SortLinks category={activeCategory} sort={activeSort} q={activeQuery} />
      <ProductResults
        category={activeCategory}
        sort={activeSort}
        q={activeQuery}
      />
    </>
  );
}

export default function ProductsPage({ searchParams }: Props) {
  return (
    <main>
      <Container className={styles.section}>
        <h1 className={styles.title}>Shop</h1>
        <Suspense fallback={<Skeleton />}>
          <ProductList searchParams={searchParams} />
        </Suspense>
      </Container>
    </main>
  );
}
