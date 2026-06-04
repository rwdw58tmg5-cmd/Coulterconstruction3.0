import type { Metadata } from "next";
import "./globals.css";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { contact, seoKeywords } from "@/lib/content";

export const metadata: Metadata = {
  metadataBase: new URL(`https://${contact.domain}`),
  title: {
    default: "Coulter Construction Ltd | Bay of Plenty Residential Builder",
    template: "%s | Coulter Construction Ltd"
  },
  description:
    "Coulter Construction Ltd is a Bay of Plenty residential builder specialising in new builds, renovations, decks, insurance repairs, bathrooms, laundries, maintenance and additions.",
  keywords: seoKeywords,
  applicationName: "Coulter Construction Ltd",
  authors: [{ name: contact.owner }],
  creator: contact.business,
  publisher: contact.business,
  openGraph: {
    title: "Coulter Construction Ltd",
    description:
      "Quality residential building and renovation specialists across the Bay of Plenty.",
    url: `https://${contact.domain}`,
    siteName: contact.business,
    images: [
      {
        url: "/images/figma-hero.jpg",
        width: 1360,
        height: 330,
        alt: "Modern residential home by Coulter Construction Ltd"
      }
    ],
    locale: "en_NZ",
    type: "website"
  },
  alternates: {
    canonical: "/"
  },
  twitter: {
    card: "summary_large_image",
    title: "Coulter Construction Ltd",
    description: "Bay of Plenty residential builder for new builds, renovations and decks.",
    images: ["/images/figma-hero.jpg"]
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-NZ">
      <body>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
