"use server";

import { hash } from "bcryptjs";
import { AuthError } from "next-auth";

import { signIn, signOut } from "@/lib/auth";
import { db } from "@/lib/prisma";

export async function register(_: string | undefined, formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");

  if (!name || !email || password.length < 8) {
    return "Enter your name, email and a password of 8+ characters.";
  }

  const user = await db.user.findUnique({ where: { email } });

  if (user) {
    return "This email is already registered.";
  }

  await db.user.create({
    data: { name, email, passwordHash: await hash(password, 12) },
  });

  await signIn("credentials", { email, password, redirectTo: "/" });
}

export async function login(_: string | undefined, formData: FormData) {
  try {
    await signIn("credentials", {
      email: formData.get("email"),
      password: formData.get("password"),
      redirectTo: "/",
    });
  } catch (error) {
    if (error instanceof AuthError) return "Wrong email or password.";

    throw error;
  }
}

export async function logout() {
  await signOut({ redirectTo: "/" });
}