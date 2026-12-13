import { ProductCard } from "@/components/product/ProductCard";
import type { Category, Product } from "@/generated/prisma/client";

type ProductGridProps = {
  products: (Product & { category: Category })[];
};

const styles = {
  grid: "grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-10",
};

export function ProductGrid({ products }: ProductGridProps) {
  return (
    <div className={styles.grid}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}