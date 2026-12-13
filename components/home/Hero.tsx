import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/layout/Container";

const styles = {
  section: "py-8 lg:py-12",
  card: "light relative overflow-hidden rounded-tile bg-[#efe3d5] text-ink lg:flex lg:aspect-video lg:items-center",
  content: "relative z-10 p-8 lg:w-1/2 lg:p-14",
  eyebrow: "text-xs font-medium uppercase tracking-[0.3em] text-accent",
  title: "mt-4 text-4xl font-medium tracking-tight lg:text-6xl",
  titleAccent: "font-serif font-normal italic text-accent",
  text: "mt-5 max-w-md text-base text-muted",
  link: "mt-8 inline-flex h-13 items-center rounded-full bg-accent px-8 font-medium text-on-accent transition duration-150 ease-soft hover:bg-accent-hover active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
  media: "relative aspect-4/3 lg:absolute lg:inset-0 lg:aspect-auto",
  image: "object-cover object-right",
};

export function Hero() {
  return (
    <Container className={styles.section}>
      <div className={styles.card}>
        <div className={styles.content}>
          <p className={styles.eyebrow}>New collection</p>
          <h1 className={styles.title}>
            Timeless <span className={styles.titleAccent}>Elegance</span>
          </h1>
          <p className={styles.text}>Refined technology, chosen for the way you live and work.</p>
          <Link href="/products" className={styles.link}>
            Shop now
          </Link>
        </div>
        <div className={styles.media}>
          <Image
            src="/images/hero-headphones.png"
            alt="Ivory and gold headphones on a beige plinth"
            fill
            sizes="(min-width: 1280px) 1200px, 100vw"
            loading="eager"
            fetchPriority="high"
            className={styles.image}
          />
        </div>
      </div>
    </Container>
  );
}