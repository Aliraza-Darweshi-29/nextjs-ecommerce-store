import { Suspense } from "react";
import { cacheLife } from "next/cache";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Star } from "lucide-react";
import type { Metadata } from "next";

import { Container } from "@/components/layout/Container";
import { AddToCartButton } from "@/components/product/AddToCartButton";
import { db } from "@/lib/prisma";
import { FavoriteButton } from "@/components/product/FavoriteButton";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProduct(slug);

  if (!product) return {};

  const [image] = product.images;
  const description = product.description.slice(0, 155);

  return {
    title: product.title,
    description,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      title: product.title,
      description,
      images: image ? [image] : [],
    },
  };
}

type Props = {
  params: Promise<{ slug: string }>;
};

const styles = {
  section: "py-12 lg:py-16",
  grid: "grid gap-10 lg:grid-cols-2 lg:gap-16",
  media: "relative aspect-square overflow-hidden rounded-tile bg-tile",
  image: "object-contain p-8",
  category: "text-xs font-medium uppercase tracking-[0.3em] text-accent",
  title: "mt-4 text-3xl font-medium lg:text-4xl",
  rating: "mt-3 flex items-center gap-2 text-sm text-muted",
  star: "size-4 fill-accent text-accent",
  price: "mt-6 text-3xl font-medium",
  stock: "mt-2 text-sm text-success",
  soldOut: "mt-2 text-sm text-danger",
  description: "mt-6 max-w-prose text-muted",
  skeleton: "aspect-video animate-pulse rounded-tile bg-raised",
  actions: "mt-8 flex flex-wrap items-center gap-3",
};

async function getProduct(slug: string) {
  "use cache";
  cacheLife("hours");

  return db.product.findUnique({
    where: { slug },
    include: { category: true },
  });
}

async function ProductDetails({ params }: Props) {
  const { slug } = await params;
  const product = await getProduct(slug);

  if (!product) {
    notFound();
  }

  const [image] = product.images;

  return (
    <div className={styles.grid}>
      <div className={styles.media}>
        {image && (
          <Image
            src={image}
            alt={product.title}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className={styles.image}
          />
        )}
      </div>
      <div>
        <Link
          href={`/products?category=${product.category.slug}`}
          className={styles.category}
        >
          {product.category.name}
        </Link>
        <h1 className={styles.title}>{product.title}</h1>
        <p className={styles.rating}>
          <Star className={styles.star} aria-hidden />
          {product.rating.toFixed(1)}
        </p>
        <p className={styles.price}>${(product.priceCents / 100).toFixed(2)}</p>
        <p className={product.stock > 0 ? styles.stock : styles.soldOut}>
          {product.stock > 0 ? "In stock" : "Out of stock"}
        </p>
        <p className={styles.description}>{product.description}</p>
        <div className={styles.actions}>
          <AddToCartButton
            item={{
              slug: product.slug,
              title: product.title,
              priceCents: product.priceCents,
              image: image ?? "",
              stock: product.stock,
            }}
          />
          <FavoriteButton
  item={{
    slug: product.slug,
    title: product.title,
    priceCents: product.priceCents,
    image: image ?? "",
  }}
/>
        </div>
      </div>
    </div>
  );
}

export default function ProductPage({ params }: Props) {
  return (
    <main>
      <Container className={styles.section}>
        <Suspense fallback={<div className={styles.skeleton} />}>
          <ProductDetails params={params} />
        </Suspense>
      </Container>
    </main>
  );
}
