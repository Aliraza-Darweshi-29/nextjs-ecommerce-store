"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

import { db } from "@/lib/prisma";
import { requireAdmin } from "@/lib/require-admin";

const productSchema = z.object({
  title: z.string().min(3),
  description: z.string().min(10),
  price: z.coerce.number().positive(),
  stock: z.coerce.number().int().min(0),
  categoryId: z.string().min(1),
  image: z.string().url(),
});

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

export async function createProduct(
  _state: { error: string } | undefined,
  formData: FormData,
) {
  await requireAdmin();

  const parsed = productSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { error: "Please check the form fields." };

  const { title, description, price, stock, categoryId, image } = parsed.data;
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  const existing = await db.product.findUnique({ where: { slug } });
  if (existing) return { error: "A product with this title already exists." };

  await db.product.create({
    data: {
      slug,
      title,
      description,
      priceCents: Math.round(price * 100),
      stock,
      images: [image],
      rating: 0,
      categoryId,
    },
  });

  revalidatePath("/admin/products");
  revalidatePath("/products");
  redirect("/admin/products");
}

export async function updateProduct(
  productId: string,
  _state: { error: string } | undefined,
  formData: FormData,
) {
  await requireAdmin();

  const parsed = productSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { error: "Please check the form fields." };

  const product = await db.product.findUnique({
    where: { id: productId },
    select: { images: true },
  });
  if (!product) return { error: "Product not found." };

  const { title, description, price, stock, categoryId, image } = parsed.data;

  await db.product.update({
    where: { id: productId },
    data: {
      title,
      description,
      priceCents: Math.round(price * 100),
      stock,
      images: [image, ...product.images.slice(1)],
      categoryId,
    },
  });

  revalidatePath("/admin/products");
  revalidatePath("/products");
  redirect("/admin/products");
}

export async function deleteProduct(productId: string) {
  await requireAdmin();

  const ordered = await db.orderItem.count({ where: { productId } });
  if (ordered) return { error: "This product has orders." };

  await db.product.delete({ where: { id: productId } });

  revalidatePath("/admin/products");
  revalidatePath("/products");
}