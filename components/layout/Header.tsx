"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

import { Container } from "@/components/layout/Container";
import { NavLink } from "@/components/layout/NavLink";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { SearchForm } from "@/components/layout/SearchForm";
import { CartLink } from "@/components/layout/CartLink";
import { FavoritesLink } from "@/components/layout/FavoritesLink";

type Props = {
  account: ReactNode;
};

const CATEGORY_LINKS = [
  { label: "Smartphones", href: "/products?category=smartphones" },
  { label: "Laptops", href: "/products?category=laptops" },
  { label: "Tablets", href: "/products?category=tablets" },
  { label: "Watches", href: "/products?category=watches" },
  { label: "Accessories", href: "/products?category=accessories" },
];

const MENU_LINKS = [
  { label: "Shop", href: "/products" },
  { label: "New arrivals", href: "/products?sort=newest" },
  ...CATEGORY_LINKS,
];

const styles = {
  header: "sticky top-0 z-40 border-b transition-colors duration-250 ease-soft",
  headerTop: "border-transparent",
  headerScrolled: "border-line bg-canvas/80 backdrop-blur-md",
  headerOpen: "border-line bg-canvas",
  row: "flex h-16 items-center justify-between lg:h-18",
  logo: "flex flex-col items-center leading-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
  brand: "text-xl font-medium tracking-[0.3em]",
  store: "mt-1 text-[0.625rem] tracking-[0.5em] text-muted",
  nav: "hidden items-center gap-1 rounded-full border border-line bg-surface p-1 lg:flex",
  link: "rounded-full px-4 py-2 text-sm transition duration-150 ease-soft hover:bg-raised focus-visible:outline-2 focus-visible:outline-accent",
  linkActive: "bg-raised text-accent",
  actions: "flex items-center gap-1 sm:gap-2",
  menuButton:
    "flex size-11 cursor-pointer items-center justify-center rounded-full border border-line focus-visible:outline-2 focus-visible:outline-accent lg:hidden",
  menuIcon: "size-5",
  menu: "lg:hidden",
  menuList: "flex flex-col pb-4",
  menuLink:
    "rounded-full px-4 py-3 text-sm hover:bg-raised focus-visible:outline-2 focus-visible:outline-accent",
  menuLinkActive: "bg-raised text-accent",
  search: "hidden lg:block",
  categories: "hidden border-t border-line lg:block",
  categoryList: "flex h-12 items-center justify-center gap-1",
  categoryLink:
    "rounded-full px-4 py-1.5 text-sm text-muted transition duration-150 ease-soft hover:text-accent focus-visible:outline-2 focus-visible:outline-accent",
  categoryLinkActive: "text-accent",
};

export function Header({ account }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  function toggle() {
    setOpen(!open);
  }

  function close() {
    setOpen(false);
  }

  useEffect(() => {
    function update() {
      setScrolled(window.scrollY > 8);
    }

    // The browser can restore a scroll position before any scroll event fires
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const background = scrolled ? styles.headerScrolled : styles.headerTop;
  const HIDDEN_PATHS = ["/", "/products"];
  const showCategories = !HIDDEN_PATHS.includes(pathname);

  return (
    <header
      className={[styles.header, open ? styles.headerOpen : background].join(
        " ",
      )}
    >
      <Container className={styles.row}>
        <Link href="/" className={styles.logo} onClick={close}>
          <span className={styles.brand}>ELXIV</span>
          <span className={styles.store}>STORE</span>
        </Link>
        <nav className={styles.nav}>
          <NavLink
            href="/products"
            label="Shop"
            className={styles.link}
            activeClassName={styles.linkActive}
          />
          <NavLink
            href="/products?sort=newest"
            label="New arrivals"
            className={styles.link}
            activeClassName={styles.linkActive}
          />
        </nav>
        <div className={styles.actions}>
          <div className={styles.search}>
            <SearchForm />
          </div>
          <ThemeToggle />
          <FavoritesLink onClick={close} />
          <CartLink onClick={close} />
          <div onClick={close}>{account}</div>
          <button
            type="button"
            className={styles.menuButton}
            onClick={toggle}
            aria-expanded={open}
            aria-label="Menu"
          >
            {open ? (
              <X className={styles.menuIcon} />
            ) : (
              <Menu className={styles.menuIcon} />
            )}
          </button>
        </div>
      </Container>
      {showCategories && (
        <nav className={styles.categories} aria-label="Categories">
          <Container className={styles.categoryList}>
            {CATEGORY_LINKS.map((item) => (
              <NavLink
                key={item.href}
                href={item.href}
                label={item.label}
                className={styles.categoryLink}
                activeClassName={styles.categoryLinkActive}
              />
            ))}
          </Container>
        </nav>
      )}
      {open && (
        <nav className={styles.menu} aria-label="Mobile">
          <Container className={styles.menuList}>
            <SearchForm onSubmit={close} />
            {MENU_LINKS.map((item) => (
              <NavLink
                key={item.href}
                href={item.href}
                label={item.label}
                className={styles.menuLink}
                activeClassName={styles.menuLinkActive}
                onClick={close}
              />
            ))}
          </Container>
        </nav>
      )}
    </header>
  );
}
