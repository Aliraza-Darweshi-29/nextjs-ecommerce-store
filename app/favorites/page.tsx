import type { Metadata } from "next";

import { FavoritesView } from "@/components/favorites/FavoritesView";
import { Container } from "@/components/layout/Container";

export const metadata = { title: "Favorites", robots: { index: false } };

const styles = {
  section: "py-12 lg:py-16",
  title: "text-3xl font-medium lg:text-4xl",
};

export default function FavoritesPage() {
  return (
    <main>
      <Container className={styles.section}>
        <h1 className={styles.title}>Favorites</h1>
        <FavoritesView />
      </Container>
    </main>
  );
}