import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

import { requireAdmin } from "@/lib/require-admin";

export const metadata: Metadata = { title: "Admin" };

const styles = {
  page: "mx-auto w-full max-w-7xl px-8 py-16",
  title: "text-4xl font-medium",
  text: "mt-4 opacity-70",
  link: "mt-6 inline-block underline underline-offset-4",
};

async function AdminContent() {
  await requireAdmin();

  return (
    <>
      <h1 className={styles.title}>Admin</h1>
      <p className={styles.text}>Welcome, admin.</p>
      <Link href="/admin/orders" className={styles.link}>
        Orders
      </Link>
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