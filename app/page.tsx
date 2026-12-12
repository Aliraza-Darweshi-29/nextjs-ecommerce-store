import { ThemeToggle } from "@/components/ui/ThemeToggle";

const styles = {
  main: "flex min-h-screen items-center justify-center gap-4",
  title: "text-4xl font-bold text-ink",
};

export default function Home() {
  return (
    <main className={styles.main}>
      <h1 className={styles.title}>ELXIV Store</h1>
      <ThemeToggle />
    </main>
  );
}
