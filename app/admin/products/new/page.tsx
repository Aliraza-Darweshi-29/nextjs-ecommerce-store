import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";

import { ProductForm } from "@/components/admin/ProductForm";
import { db } from "@/lib/prisma";
import { requireAdmin } from "@/lib/require-admin";

export const metadata: Metadata = { title: "New product" };

const styles = {
  page: "mx-auto w-full max-w-7xl px-8 py-16",
  title: "text-4xl font-medium",
};

async function NewProductForm() {
  await connection();
  await requireAdmin();

  const categories = await db.category.findMany({
    orderBy: { name: "asc" },
    select: { id: true, name: true },
  });

  return <ProductForm categories={categories} />;
}

export default function NewProductPage() {
  return (
    <div className={styles.page}>
      <h1 className={styles.title}>New product</h1>
      <Suspense fallback={<p>Loading...</p>}>
        <NewProductForm />
      </Suspense>
    </div>
  );
}