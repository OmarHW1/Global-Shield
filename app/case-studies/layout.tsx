import type { ReactNode } from "react"
import { pageMetadata } from "@/lib/site"

export const metadata = pageMetadata({
  title: "Security Guides & News Analysis | Global Shield",
  description:
    "Practical guides to hiring close protection in the UK, plus analysis of security incidents affecting high-profile people and homes in London.",
  path: "/case-studies",
})

export default function Layout({ children }: { children: ReactNode }) {
  return children
}
