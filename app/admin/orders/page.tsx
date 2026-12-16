import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";

import { setOrderStatus } from "@/lib/admin-actions";
import { db } from "@/lib/prisma";
import { requireAdmin } from "@/lib/require-admin";

export const metadata: Metadata = { title: "Orders" };

const styles = {
  page: "mx-auto w-full max-w-7xl px-8 py-16",
  title: "text-4xl font-medium",
  tableWrap: "mt-8 overflow-x-auto",
  table: "w-full text-left",
  headRow: "border-b border-current/20",
  headCell: "py-3 pr-6 text-sm font-medium opacity-70",
  row: "border-b border-current/10",
  cell: "py-4 pr-6",
  actions: "flex gap-4",
  button: "text-sm underline underline-offset-4",
};

async function OrdersTable() {
  await connection();
  await requireAdmin();

  const orders = await db.order.findMany({
    orderBy: { createdAt: "desc" },
    include: { _count: { select: { items: true } } },
  });

  return (
    <div className={styles.tableWrap}>
      <table className={styles.table}>
        <thead>
          <tr className={styles.headRow}>
            <th className={styles.headCell}>Order</th>
            <th className={styles.headCell}>Date</th>
            <th className={styles.headCell}>Items</th>
            <th className={styles.headCell}>Total</th>
            <th className={styles.headCell}>Status</th>
            <th className={styles.headCell}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.id} className={styles.row}>
              <td className={styles.cell}>{order.id.slice(-8)}</td>
              <td className={styles.cell}>
                {order.createdAt.toLocaleDateString("en-US")}
              </td>
              <td className={styles.cell}>{order._count.items}</td>
              <td className={styles.cell}>
                ${(order.totalCents / 100).toFixed(2)}
              </td>
              <td className={styles.cell}>{order.status}</td>
              <td className={styles.cell}>
                {order.status === "PAID" && (
                  <div className={styles.actions}>
                    <form
                      action={setOrderStatus.bind(null, order.id, "SHIPPED")}
                    >
                      <button className={styles.button}>Ship</button>
                    </form>
                    <form
                      action={setOrderStatus.bind(null, order.id, "CANCELLED")}
                    >
                      <button className={styles.button}>Cancel</button>
                    </form>
                  </div>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function OrdersPage() {
  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Orders</h1>
      <Suspense fallback={<p>Loading...</p>}>
        <OrdersTable />
      </Suspense>
    </div>
  );
}
