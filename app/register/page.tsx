import type { Metadata } from "next";

import { RegisterForm } from "@/components/auth/RegisterForm";
import { Container } from "@/components/layout/Container";

export const metadata = { title: "Register", robots: { index: false } };

const styles = {
  section: "py-12 lg:py-16",
  box: "mx-auto max-w-sm",
  title: "text-3xl font-medium lg:text-4xl",
};

export default function RegisterPage() {
  return (
    <main>
      <Container className={styles.section}>
        <div className={styles.box}>
          <h1 className={styles.title}>Create account</h1>
          <RegisterForm />
        </div>
      </Container>
    </main>
  );
}