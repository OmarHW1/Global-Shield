import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import ScrollToTop from "@/components/scroll-to-top"
import MessageButtons from "@/components/message-buttons"
import MobileContactBar from "@/components/mobile-contact-bar"
import { JsonLd } from "@/components/json-ld"
import { SITE } from "@/lib/site"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: "Global Shield Protection - Bespoke Close Protection | International Risk Management",
  description:
    "Elite close protection services for high-net-worth individuals, celebrities, executives, and diplomats. Precision, Discretion, Peace of Mind.",
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en-GB">
      <body className={`${inter.className} pb-16 md:pb-0`}>
        <JsonLd
          data={{
            "@type": "ProfessionalService",
            "@id": `${SITE.url}/#organization`,
            name: SITE.name,
            alternateName: "Global Shield Protection",
            url: SITE.url,
            logo: `${SITE.url}/images/c1-black-logo.png`,
            image: `${SITE.url}${SITE.defaultImage}`,
            telephone: "+447497580732",
            email: SITE.email,
            description:
              "London-based close protection company providing bodyguards, residential security, secure transport and travel security.",
            address: { "@type": "PostalAddress", addressLocality: "London", addressCountry: "GB" },
            areaServed: ["London", "United Kingdom", "Worldwide"],
            sameAs: [SITE.instagram],
          }}
        />
        <ScrollToTop />
        <Navigation />
        <main className="pt-16">{children}</main>
        <Footer />
        <MessageButtons />
        <MobileContactBar />
      </body>
    </html>
  )
}
