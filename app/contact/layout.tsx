import type { ReactNode } from "react"
import { pageMetadata } from "@/lib/site"

export const metadata = pageMetadata({
  title: "Contact Global Shield | Close Protection London",
  description:
    "Call, email or message Global Shield in confidence about close protection, residential security or secure transport in London and abroad.",
  path: "/contact",
})

export default function Layout({ children }: { children: ReactNode }) {
  return children
}
