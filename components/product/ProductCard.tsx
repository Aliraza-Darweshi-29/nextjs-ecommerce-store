import Image from "next/image";
import Link from "next/link";

import { Rating } from "@/components/product/Rating";
import { Badge } from "@/components/ui/Badge";
import type { Category, Product } from "@/generated/prisma/client";

type ProductCardProps = {
  product: Product & { category: Category };
};

const styles = {
  card: "group block rounded-card border border-line bg-surface p-2 transition duration-300 ease-soft hover:-translate-y-1 hover:border-accent/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
  tile: "relative aspect-square overflow-hidden rounded-xl bg-tile",
  image: "object-contain p-4 transition-transform duration-300 ease-soft group-hover:scale-[1.04]",
  imageSoldOut: "opacity-60",
  badge: "absolute left-3 top-3",
  info: "space-y-2 p-2 pt-4",
  category: "text-xs font-semibold uppercase tracking-[0.18em] text-accent",
  title: "line-clamp-2 font-medium",
  price: "font-semibold",
};

export function ProductCard({ product }: ProductCardProps) {
  const soldOut = product.stock === 0;
  const lowStock = !soldOut && product.stock < 5;

  return (
    <Link href={`/products/${product.slug}`} className={styles.card}>
      <div className={styles.tile}>
        <Image
          src={product.images[0]}
          alt={product.title}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
          className={[styles.image, soldOut ? styles.imageSoldOut : ""].join(" ")}
        />
        <div className={styles.badge}>
          {soldOut && <Badge variant="soldOut">Sold out</Badge>}
          {lowStock && <Badge variant="lowStock">Low stock</Badge>}
        </div>
      </div>
      <div className={styles.info}>
        <p className={styles.category}>{product.category.name}</p>
        <h3 className={styles.title}>{product.title}</h3>
        <Rating value={product.rating} />
        <p className={styles.price}>${(product.priceCents / 100).toFixed(2)}</p>
      </div>
    </Link>
  );
}
