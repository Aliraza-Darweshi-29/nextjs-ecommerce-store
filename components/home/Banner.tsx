import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/ui/Badge";
import Image from "next/image";

const styles = {
  section: "pb-16 lg:pb-24",
  card: "light overflow-hidden rounded-tile bg-raised text-ink lg:flex",
  media: "relative h-28 lg:h-auto lg:w-2/5 lg:mask-r-from-70%",  image: "object-cover",
  content: "flex flex-col items-start gap-6 p-8 lg:flex-1 lg:flex-row lg:items-center lg:justify-between lg:p-12",
  title: "mt-3 text-3xl font-medium tracking-tight lg:text-4xl",
  titleAccent: "font-serif font-normal italic text-accent",
  text: "mt-2 text-sm text-muted",
  link: "inline-flex h-11 shrink-0 items-center rounded-full bg-ink px-6 text-sm font-medium text-canvas transition duration-150 ease-soft hover:opacity-90 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
};

export function Banner() {
  return (
    <Container className={styles.section}>
      <div className={styles.card}>
        <div className={styles.media}>
  <Image src="/images/banner.png" alt="" fill sizes="(min-width: 1024px) 40vw, 100vw" className={styles.image} />
</div>
        <div className={styles.content}>
          <div>
            <Badge variant="new">New arrival</Badge>
            <h2 className={styles.title}>
              Beyond <span className={styles.titleAccent}>Performance</span>
            </h2>
            <p className={styles.text}>Power. Elegance. Together.</p>
          </div>
          <Link href="/products?sort=newest" className={styles.link}>
            Discover
          </Link>
        </div>
      </div>
    </Container>
  );
}