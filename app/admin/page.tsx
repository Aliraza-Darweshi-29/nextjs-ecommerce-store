import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";

import { requireAdmin } from "@/lib/require-admin";

export const metadata: Metadata = { title: "Admin" };

const styles = {
  page: "mx-auto w-full max-w-7xl px-8 py-16",
  title: "text-4xl font-medium",
  text: "mt-4 opacity-70",
  links: "mt-6 flex gap-6",
  link: "underline underline-offset-4",
};

async function AdminContent() {
  await connection();
  await requireAdmin();

  return (
    <>
      <h1 className={styles.title}>Admin</h1>
      <p className={styles.text}>Welcome, admin.</p>
      <nav className={styles.links}>
        <Link href="/admin/orders" className={styles.link}>
          Orders
        </Link>
        <Link href="/admin/products" className={styles.link}>
          Products
        </Link>
      </nav>
    </>
  );
}

export default function AdminPage() {
  return (
    <div className={styles.page}>
      <Suspense fallback={<p>Loading...</p>}>
        <AdminContent />
      </Suspense>
    </div>
  );
}
