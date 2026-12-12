import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";

import { PrismaClient } from "../generated/prisma/client";

type DummyProduct = {
  title: string;
  description: string;
  price: number;
  stock: number;
  images: string[];
  rating: number;
};

const categories = [
  { name: "Smartphones", slug: "smartphones", sources: ["smartphones"] },
  { name: "Laptops", slug: "laptops", sources: ["laptops"] },
  { name: "Tablets", slug: "tablets", sources: ["tablets"] },
  { name: "Watches", slug: "watches", sources: ["mens-watches", "womens-watches"] },
  { name: "Accessories", slug: "accessories", sources: ["mobile-accessories"] },
];

const db = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
});

async function main() {
  for (const { name, slug, sources } of categories) {
    const category = await db.category.upsert({
      where: { slug },
      update: {},
      create: { name, slug },
    });

    for (const source of sources) {
      const response = await fetch(`https://dummyjson.com/products/category/${source}`);
      const { products }: { products: DummyProduct[] } = await response.json();

      for (const item of products) {
        const productSlug = item.title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-|-$/g, "");

        await db.product.upsert({
          where: { slug: productSlug },
          update: {},
          create: {
            slug: productSlug,
            title: item.title,
            description: item.description,
            priceCents: Math.round(item.price * 100),
            stock: item.stock,
            images: item.images,
            rating: item.rating,
            categoryId: category.id,
          },
        });
      }
    }
  }
}

main().finally(() => db.$disconnect());