import type { MetadataRoute } from "next";
import { db } from "@/lib/prisma";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await db.product.findMany({ select: { slug: true } });

  return [
    { url: siteUrl },
    { url: `${siteUrl}/products` },
    ...products.map((p) => ({ url: `${siteUrl}/products/${p.slug}` })),
  ];
}
