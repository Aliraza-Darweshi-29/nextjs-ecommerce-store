import type { Metadata } from "next";
import { Suspense } from "react";

import { requireAdmin } from "@/lib/require-admin";

export const metadata: Metadata = { title: "Admin" };

const styles = {
  page: "mx-auto w-full max-w-7xl px-8 py-16",
  title: "text-4xl font-medium",
  text: "mt-4 opacity-70",
};

async function AdminContent() {
  await requireAdmin();

  return (
    <>
      <h1 className={styles.title}>Admin</h1>
      <p className={styles.text}>Welcome, admin.</p>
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
