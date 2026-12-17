import type { Metadata } from "next";
import Link from "next/link";

import { LoginForm } from "@/components/auth/LoginForm";
import { Container } from "@/components/layout/Container";

export const metadata = { title: "Login", robots: { index: false } };

const styles = {
  section: "py-12 lg:py-16",
  box: "mx-auto max-w-sm",
  title: "text-3xl font-medium lg:text-4xl",
  text: "mt-6 text-sm text-muted",
  link: "text-accent underline",
};

export default function LoginPage() {
  return (
    <main>
      <Container className={styles.section}>
        <div className={styles.box}>
          <h1 className={styles.title}>Sign in</h1>
          <LoginForm />
          <p className={styles.text}>
            No account?{" "}
            <Link href="/register" className={styles.link}>
              Create one
            </Link>
          </p>
        </div>
      </Container>
    </main>
  );
}