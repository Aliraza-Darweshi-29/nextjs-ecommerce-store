import type { DefaultSession } from "next-auth";

import type { UserRole } from "@/generated/prisma/client";

declare module "next-auth" {
  interface User {
    role?: UserRole;
  }

  interface Session {
    user: { role?: UserRole } & DefaultSession["user"];
  }
}

declare module "@auth/core/jwt" {
  interface JWT {
    role?: UserRole;
  }
}