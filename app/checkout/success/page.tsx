import Link from "next/link";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";

import { ClearCart } from "@/components/checkout/ClearCart";
import { auth } from "@/lib/auth";
import { saveOrder } from "@/lib/orders";
import { db } from "@/lib/prisma";

type Props = {
  searchParams: Promise<{ session_id?: string }>;
};

export const metadata = { title: "Success", robots: { index: false } };

const styles = {
  page: "mx-auto max-w-xl px-8 py-20 text-center",
  message: "text-muted",
  title: "text-3xl font-medium",
  text: "mt-3 text-muted",
  link: "mt-8 inline-block rounded-full border border-accent px-8 py-3 text-accent",
};

async function OrderResult({ searchParams }: Props) {
  await connection();
  const { session_id: sessionId } = await searchParams;
  const session = await auth();
  if (!sessionId || !session?.user?.email) redirect("/");

  const user = await db.user.findUnique({
    where: { email: session.user.email },
  });
  const order = await saveOrder(sessionId);
  if (!order || order.userId !== user?.id) redirect("/cart");

  return (
    <>
      <ClearCart />
      <h1 className={styles.title}>Thank you for your order!</h1>
      <p className={styles.text}>
        Total paid: ${(order.totalCents / 100).toFixed(2)}
      </p>
      <Link href="/products" className={styles.link}>
        Continue shopping
      </Link>
    </>
  );
}

export default function SuccessPage({ searchParams }: Props) {
  return (
    <div className={styles.page}>
      <Suspense
        fallback={<p className={styles.message}>Confirming payment...</p>}
      >
        <OrderResult searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
