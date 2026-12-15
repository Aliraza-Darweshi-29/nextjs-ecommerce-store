import { db } from "@/lib/prisma";
import { stripe } from "@/lib/stripe";

export async function saveOrder(sessionId: string) {
  const existing = await db.order.findUnique({
    where: { stripeSessionId: sessionId },
  });
  if (existing) return existing;

  const checkout = await stripe.checkout.sessions.retrieve(sessionId);
  const userId = checkout.client_reference_id;
  const shipping = checkout.collected_information?.shipping_details;
  if (checkout.payment_status !== "paid" || !userId || !shipping) return null;

  const { data } = await stripe.checkout.sessions.listLineItems(sessionId, {
    limit: 100,
    expand: ["data.price.product"],
  });

  const items = data.flatMap((line) => {
    const price = line.price;
    if (!price || typeof price.product === "string" || price.product.deleted) {
      return [];
    }

    return [
      {
        productId: price.product.metadata.productId,
        titleSnapshot: price.product.name,
        priceCents: price.unit_amount ?? 0,
        quantity: line.quantity ?? 1,
      },
    ];
  });

  try {
    const [order] = await db.$transaction([
      db.order.create({
        data: {
          userId,
          status: "PAID",
          totalCents: checkout.amount_total ?? 0,
          stripeSessionId: sessionId,
          shippingAddress: { name: shipping.name, ...shipping.address },
          items: { create: items },
        },
      }),
      ...items.map((item) =>
        db.product.update({
          where: { id: item.productId },
          data: { stock: { decrement: item.quantity } },
        }),
      ),
    ]);

    return order;
  } catch {
    // The webhook and the success page can save the same order at once
    return db.order.findUnique({ where: { stripeSessionId: sessionId } });
  }
}