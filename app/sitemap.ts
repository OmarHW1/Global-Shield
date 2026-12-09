import type { MetadataRoute } from "next"
import { posts, postHref } from "@/lib/posts"
import { SERVICES, SITE } from "@/lib/site"

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "/",
    "/close-protection-london",
    "/services",
    ...SERVICES.map((s) => `/services/${s.slug}`),
    "/about",
    "/testimonials",
    "/case-studies",
    "/contact",
    "/request",
    "/privacy",
    "/terms",
  ]
  return [
    ...pages.map((path) => ({ url: `${SITE.url}${path === "/" ? "" : path}` })),
    ...posts.map((post) => ({
      url: `${SITE.url}${postHref(post)}`,
      lastModified: post.modified ?? post.date,
    })),
  ]
}
