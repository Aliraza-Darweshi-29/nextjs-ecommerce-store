import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";

import { ProductForm } from "@/components/admin/ProductForm";
import { db } from "@/lib/prisma";
import { requireAdmin } from "@/lib/require-admin";

type Props = {
  params: Promise<{ id: string }>;
};

export const metadata: Metadata = { title: "Edit product" };

const styles = {
  page: "mx-auto w-full max-w-7xl px-8 py-16",
  title: "text-4xl font-medium",
};

async function EditForm({ params }: Props) {
  await connection();
  await requireAdmin();

  const { id } = await params;
  const product = await db.product.findUnique({
    where: { id },
    select: {
      id: true,
      title: true,
      description: true,
      priceCents: true,
      stock: true,
      categoryId: true,
      images: true,
    },
  });
  if (!product) notFound();

  const categories = await db.category.findMany({
    select: { id: true, name: true },
  });

  return <ProductForm categories={categories} product={product} />;
}

export default function EditProductPage({ params }: Props) {
  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Edit product</h1>
      <Suspense fallback={<p>Loading...</p>}>
        <EditForm params={params} />
      </Suspense>
    </div>
  );
}