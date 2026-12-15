import { saveOrder } from "@/lib/orders";
import { stripe } from "@/lib/stripe";

export async function POST(request: Request) {
  // Stripe signs the raw body, so it must be read as text, not parsed
  const body = await request.text();
  const signature = request.headers.get("stripe-signature") ?? "";

  try {
    const event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET ?? "",
    );

    if (event.type === "checkout.session.completed") {
      await saveOrder(event.data.object.id);
    }
  } catch {
    return new Response("Webhook error", { status: 400 });
  }

  return new Response(null, { status: 200 });
}