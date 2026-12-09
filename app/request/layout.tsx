import type { ReactNode } from "react"
import { pageMetadata } from "@/lib/site"

export const metadata = pageMetadata({
  title: "Request Close Protection | Confidential Consultation | Global Shield",
  description:
    "Request a confidential consultation about close protection. Tell us the location, dates and concerns, and we will recommend suitable cover.",
  path: "/request",
})

export default function Layout({ children }: { children: ReactNode }) {
  return children
}
