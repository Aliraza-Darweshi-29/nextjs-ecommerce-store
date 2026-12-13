import Link from "next/link";

import { Container } from "@/components/layout/Container";

const categories = ["Smartphones", "Laptops", "Tablets", "Watches", "Accessories"];

const styles = {
  footer: "border-t border-line",
  grid: "grid gap-12 py-16 md:grid-cols-3",
  brand: "text-xl font-medium tracking-[0.3em]",
  tagline: "mt-4 font-serif text-2xl italic",
  text: "mt-2 text-sm text-muted",
  title: "text-sm font-medium",
  list: "mt-4 space-y-3",
  link: "text-sm text-muted transition-colors duration-150 ease-soft hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
};

export function Footer() {
  return (
    <footer className={styles.footer}>
      <Container className={styles.grid}>
        <div>
          <p className={styles.brand}>ELXIV</p>
          <p className={styles.tagline}>Considered technology.</p>
          <p className={styles.text}>Curated devices and accessories.</p>
        </div>
        <div>
          <h2 className={styles.title}>Shop</h2>
          <ul className={styles.list}>
            {categories.map((name) => (
              <li key={name}>
                <Link href={`/products?category=${name.toLowerCase()}`} className={styles.link}>
                  {name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className={styles.title}>Account</h2>
          <ul className={styles.list}>
            <li>
              <Link href="/login" className={styles.link}>
                Sign in
              </Link>
            </li>
            <li>
              <Link href="/register" className={styles.link}>
                Register
              </Link>
            </li>
          </ul>
        </div>
      </Container>
    </footer>
  );
}
