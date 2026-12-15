"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { z } from "zod";

import { auth } from "@/lib/auth";
import { db } from "@/lib/prisma";
import { stripe } from "@/lib/stripe";

const cartSchema = z
  .array(z.object({ slug: z.string(), quantity: z.number().int().positive() }))
  .min(1);

export async function startCheckout(cart: z.infer<typeof cartSchema>) {
  const session = await auth();
  if (!session?.user?.email) redirect("/login");

  const user = await db.user.findUnique({
    where: { email: session.user.email },
  });
  if (!user) redirect("/login");

  const items = cartSchema.parse(cart);
  const products = await db.product.findMany({
    where: { slug: { in: items.map((item) => item.slug) } },
  });

  const lineItems = products.flatMap((product) => {
    const item = items.find((entry) => entry.slug === product.slug);
    const quantity = Math.min(item?.quantity ?? 0, product.stock);
    if (quantity < 1) return [];

    return [
      {
        quantity,
        price_data: {
          currency: "usd",
          unit_amount: product.priceCents,
          product_data: {
            name: product.title,
            metadata: { productId: product.id },
          },
        },
      },
    ];
  });
  if (lineItems.length === 0) redirect("/cart");

  const origin = (await headers()).get("origin");
  const checkout = await stripe.checkout.sessions.create({
    mode: "payment",
    line_items: lineItems,
    customer_email: user.email,
    client_reference_id: user.id,
    shipping_address_collection: { allowed_countries: ["PK", "AE", "GB", "US"] },
    adaptive_pricing: { enabled: false },
    success_url: `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/cart`,
  });
  if (!checkout.url) throw new Error("Checkout URL is missing");

  redirect(checkout.url);
}