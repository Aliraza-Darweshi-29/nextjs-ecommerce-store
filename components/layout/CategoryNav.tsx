"use client";

import { usePathname } from "next/navigation";

import { Container } from "@/components/layout/Container";
import { NavLink } from "@/components/layout/NavLink";

export const CATEGORY_LINKS = [
  { label: "Smartphones", href: "/products?category=smartphones" },
  { label: "Laptops", href: "/products?category=laptops" },
  { label: "Tablets", href: "/products?category=tablets" },
  { label: "Watches", href: "/products?category=watches" },
  { label: "Accessories", href: "/products?category=accessories" },
];

const HIDDEN_PATHS = ["/", "/products"];

const styles = {
  nav: "hidden border-t border-line lg:block",
  list: "flex h-12 items-center justify-center gap-1",
  link: "rounded-full px-4 py-1.5 text-sm text-muted transition duration-150 ease-soft hover:text-accent focus-visible:outline-2 focus-visible:outline-accent",
  linkActive: "text-accent",
};

export function CategoryNav() {
  const pathname = usePathname();

  if (HIDDEN_PATHS.includes(pathname)) {
    return null;
  }

  return (
    <nav className={styles.nav} aria-label="Categories">
      <Container className={styles.list}>
        {CATEGORY_LINKS.map((item) => (
          <NavLink
            key={item.href}
            href={item.href}
            label={item.label}
            className={styles.link}
            activeClassName={styles.linkActive}
          />
        ))}
      </Container>
    </nav>
  );
}
