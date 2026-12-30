import type { Metadata } from "next";
import { Inter, Playfair_Display, Plus_Jakarta_Sans, Poppins } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingContactButtons } from "@/components/shared/FloatingContactButtons";
import { LocalBusinessSchema } from "@/components/schema/LocalBusinessSchema";
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";
import { siteConfig } from "@/data/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-display",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-body-alt",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | Force Urbania on Rent`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name }],
  generator: "Next.js",
  keywords: ["urbania hire in jaisalmer", "force urbania rental jaisalmer", "CKP Tour & Travels"],
  // Sitewide default share image; pages with their own openGraph/twitter override it.
  openGraph: {
    title: siteConfig.name,
    description: siteConfig.description,
    siteName: siteConfig.name,
    locale: "en_IN",
    type: "website",
    images: [
      { url: siteConfig.ogImage, width: siteConfig.ogImageWidth, height: siteConfig.ogImageHeight, alt: siteConfig.name },
    ],
  },
  twitter: {
    card: "summary",
    title: siteConfig.name,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
  },
  // Set NEXT_PUBLIC_GSC_VERIFICATION to the Search Console token; omitted when unset.
  verification: { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION || "Ia0xBYN79tKQgygRs5uI6VPr3iFh0WomGSRg4wzfEn4" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // suppressHydrationWarning: browser extensions often add classes/attributes (e.g. "hydrated")
    // to <html> before React hydrates, which would otherwise log a false hydration error in dev.
    <html lang="en-IN" className={`${inter.variable} ${poppins.variable} ${playfair.variable} ${jakarta.variable}`} suppressHydrationWarning>
      <body className="flex min-h-screen flex-col" suppressHydrationWarning>
        <LocalBusinessSchema />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingContactButtons />
        <GoogleAnalytics />
      </body>
    </html>
  );
}
