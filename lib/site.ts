import type { Metadata } from "next"

export const SITE = {
  url: "https://www.globalshield.co.uk",
  name: "Global Shield Close Protection",
  phoneDisplay: "+44 (0) 7497 580 732",
  phoneHref: "tel:+447497580732",
  whatsappHref: "https://wa.me/447497580732",
  telegramHref: "https://t.me/+447497580732",
  email: "info@globalshield.co.uk",
  instagram: "https://www.instagram.com/global.shield.protection/",
  defaultImage: "/images/hero-security-team.jpg",
} as const

export const SERVICES = [
  { slug: "close-protection", name: "Close Protection" },
  { slug: "residential-security", name: "Residential Security" },
  { slug: "secure-transport", name: "Secure Transport" },
  { slug: "travel-security", name: "Travel Security" },
  { slug: "celebrity-vip-escort", name: "Celebrity & VIP Protection" },
  { slug: "intelligence-surveillance", name: "Intelligence & Surveillance" },
] as const

/** Title, description, canonical address and social preview for a page. */
export function pageMetadata({
  title,
  description,
  path,
  image = SITE.defaultImage,
  article,
}: {
  title: string
  description: string
  path: string
  image?: string
  article?: { published: string; modified?: string }
}): Metadata {
  const shared = { title, description, url: path, siteName: SITE.name, locale: "en_GB", images: [image] }
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: article
      ? {
          ...shared,
          type: "article",
          publishedTime: article.published,
          modifiedTime: article.modified ?? article.published,
        }
      : { ...shared, type: "website" },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  }
}
