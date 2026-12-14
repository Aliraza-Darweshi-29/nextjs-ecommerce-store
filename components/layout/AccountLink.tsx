import Link from "next/link";
import { LogOut, User } from "lucide-react";
import { connection } from "next/server";

import { auth } from "@/lib/auth";
import { logout } from "@/lib/auth-actions";

const styles = {
  button:
    "flex size-11 cursor-pointer items-center justify-center rounded-full border border-line focus-visible:outline-2 focus-visible:outline-accent",
  icon: "size-5",
};

export async function AccountLink() {
    // auth() reads the current time, which can't run during prerendering
  await connection();
  const session = await auth();

  if (!session) {
    return (
      <Link href="/login" className={styles.button} aria-label="Sign in">
        <User className={styles.icon} aria-hidden />
      </Link>
    );
  }

  return (
    <form action={logout}>
      <button type="submit" className={styles.button} aria-label="Sign out">
        <LogOut className={styles.icon} aria-hidden />
      </button>
    </form>
  );
}