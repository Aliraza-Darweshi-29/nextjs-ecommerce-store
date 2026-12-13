"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { Container } from "@/components/layout/Container";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

const styles = {
  header: "sticky top-0 z-40 border-b transition-colors duration-250 ease-soft",
  headerTop: "border-transparent",
  headerScrolled: "border-line bg-canvas/80 backdrop-blur-md",
  row: "flex h-16 items-center justify-between lg:h-18",
  logo: "flex flex-col items-center leading-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
  brand: "text-xl font-medium tracking-[0.3em]",
  store: "mt-1 text-[0.625rem] tracking-[0.5em] text-muted",
  nav: "hidden items-center gap-1 rounded-full border border-line bg-surface p-1 lg:flex",
  link: "rounded-full px-4 py-2 text-sm transition duration-150 ease-soft hover:bg-raised focus-visible:outline-2 focus-visible:outline-accent",
};

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function update() {
      setScrolled(window.scrollY > 8);
    }

    // The browser can restore a scroll position before any scroll event fires
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header className={[styles.header, scrolled ? styles.headerScrolled : styles.headerTop].join(" ")}>
      <Container className={styles.row}>
        <Link href="/" className={styles.logo}>
          <span className={styles.brand}>ELXIV</span>
          <span className={styles.store}>STORE</span>
        </Link>
        <nav className={styles.nav}>
          <Link href="/products" className={styles.link}>
            Shop
          </Link>
          <Link href="/products?sort=newest" className={styles.link}>
            New arrivals
          </Link>
        </nav>
        <ThemeToggle />
      </Container>
    </header>
  );
}
