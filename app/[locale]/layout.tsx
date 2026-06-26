import type { Metadata, Viewport } from "next";
import { Unbounded, Manrope, JetBrains_Mono } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import { LocaleProvider } from "@/lib/i18n";
import { locales, type Locale } from "@/lib/locales";
import SmoothScroll from "@/components/SmoothScroll";

const unbounded = Unbounded({
  variable: "--font-unbounded",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});
const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});
const jetbrains = JetBrains_Mono({
  variable: "--font-jb",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000");

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const bg = locale === "bg";
  const title = bg
    ? "AURA Web Agency — Модерни уебсайтове за локални бизнеси"
    : "AURA Web Agency — Modern websites for local businesses";
  const description = bg
    ? "AURA е дигитална агенция, която изгражда модерни, персонализирани уебсайтове за локални бизнеси — за да сте по-разбираеми, по-надеждни и по-лесни за контакт."
    : "AURA is a digital agency building modern, custom websites for local businesses — making you easier to understand, trust, and contact.";

  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    alternates: {
      canonical: `/${locale}`,
      languages: {
        "bg-BG": "/bg",
        "en-US": "/en",
        "x-default": "/bg",
      },
    },
    openGraph: {
      title,
      description,
      url: `/${locale}`,
      siteName: "AURA Web Agency",
      locale: bg ? "bg_BG" : "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#08060f",
  width: "device-width",
  initialScale: 1,
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!locales.includes(locale as Locale)) notFound();

  return (
    <html
      lang={locale}
      className={`${unbounded.variable} ${manrope.variable} ${jetbrains.variable} antialiased`}
    >
      <body>
        <LocaleProvider locale={locale as Locale}>
          <SmoothScroll>{children}</SmoothScroll>
        </LocaleProvider>
      </body>
    </html>
  );
}
