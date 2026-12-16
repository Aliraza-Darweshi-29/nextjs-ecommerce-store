import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import Link from "next/link";

import { db } from "@/lib/prisma";
import { requireAdmin } from "@/lib/require-admin";
import { DeleteButton } from "@/components/admin/DeleteButton";

export const metadata: Metadata = { title: "Products" };

const styles = {
  page: "mx-auto w-full max-w-7xl px-8 py-16",
  title: "text-4xl font-medium",
  tableWrap: "mt-8 overflow-x-auto",
  table: "w-full text-left",
  headRow: "border-b border-current/20",
  headCell: "py-3 pr-6 text-sm font-medium opacity-70",
  row: "border-b border-current/10",
  cell: "py-4 pr-6",
  edit: "underline underline-offset-4",
  link: "mt-4 inline-block underline underline-offset-4",
};

async function ProductsTable() {
  await connection();
  await requireAdmin();

  const products = await db.product.findMany({
    orderBy: { createdAt: "desc" },
    include: { category: true },
  });

  return (
    <div className={styles.tableWrap}>
      <table className={styles.table}>
        <thead>
          <tr className={styles.headRow}>
            <th className={styles.headCell}>Title</th>
            <th className={styles.headCell}>Category</th>
            <th className={styles.headCell}>Price</th>
            <th className={styles.headCell}>Stock</th>
            <th className={styles.headCell}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id} className={styles.row}>
              <td className={styles.cell}>{product.title}</td>
              <td className={styles.cell}>{product.category.name}</td>
              <td className={styles.cell}>
                ${(product.priceCents / 100).toFixed(2)}
              </td>
              <td className={styles.cell}>{product.stock}</td>
              <td className={styles.cell}>
                <Link
                  href={`/admin/products/${product.id}/edit`}
                  className={styles.edit}
                >
                  Edit
                </Link>
                <DeleteButton productId={product.id} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Products</h1>
      <Link href="/admin/products/new" className={styles.link}>
        Add product
      </Link>
      <Suspense fallback={<p>Loading...</p>}>
        <ProductsTable />
      </Suspense>
    </div>
  );
}
