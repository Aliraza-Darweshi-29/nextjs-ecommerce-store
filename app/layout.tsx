import "./globals.css";
import type { Metadata } from "next";
import { Suspense } from "react";
import { Inter, Instrument_Serif } from "next/font/google";

import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { AccountLink } from "@/components/layout/AccountLink";

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  variable: "--font-instrument",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "ELXIV Store",
    template: "%s | ELXIV Store",
  },
  description:
    "A curated premium-devices storefront and full-stack Next.js demo by ELXIV Systems, with Stripe test checkout and an admin panel.",
  openGraph: {
    type: "website",
    siteName: "ELXIV Store",
    title: "ELXIV Store",
    description:
      "Curated premium devices. A full-stack Next.js demo by ELXIV Systems.",
  },
};

const styles = {
  html: "h-full antialiased",
  body: "flex min-h-full flex-col",
  account: "size-11",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${sans.variable} ${serif.variable} ${styles.html}`}
    >
      <body className={styles.body}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
        >
          <Suspense fallback={<div className="h-16" />}>
            <Header
              account={
                <Suspense fallback={<div className={styles.account} />}>
                  <AccountLink />
                </Suspense>
              }
            />
          </Suspense>
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
