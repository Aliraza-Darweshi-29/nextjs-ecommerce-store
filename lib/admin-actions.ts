"use server";

import { revalidatePath } from "next/cache";

import { db } from "@/lib/prisma";
import { requireAdmin } from "@/lib/require-admin";

export async function setOrderStatus(
  orderId: string,
  status: "SHIPPED" | "CANCELLED",
) {
  await requireAdmin();

  await db.order.updateMany({
    where: { id: orderId, status: "PAID" },
    data: { status },
  });

  revalidatePath("/admin/orders");
}