import type { Metadata } from "next";

import { CartView } from "@/components/cart/CartView";
import { Container } from "@/components/layout/Container";

export const metadata = { title: "Cart", robots: { index: false } };

const styles = {
  section: "py-12 lg:py-16",
  title: "mb-8 text-3xl font-medium lg:text-4xl",
};

export default function CartPage() {
  return (
    <main>
      <Container className={styles.section}>
        <h1 className={styles.title}>Cart</h1>
        <CartView />
      </Container>
    </main>
  );
}
