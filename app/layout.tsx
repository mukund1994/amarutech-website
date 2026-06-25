import type { Metadata } from "next";
import "./globals.css";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

const title = "AmaruTech | Research-driven Offensive Security";
const description =
  "Boutique cybersecurity consultancy for manual penetration testing, API security assessments, cloud security reviews and security research.";

export const metadata: Metadata = {
  metadataBase: new URL("https://amarutech.co.nz"),
  title: {
    default: title,
    template: "%s | AmaruTech"
  },
  description,
  icons: {
    icon: "/favicon.svg"
  },
  openGraph: {
    title,
    description,
    url: "https://amarutech.co.nz",
    siteName: "AmaruTech",
    type: "website",
    locale: "en_NZ"
  },
  twitter: {
    card: "summary_large_image",
    title,
    description
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-sky-500 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
