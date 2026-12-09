import type { ReactNode } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { FaqSection, type Faq } from "@/components/faq-section"
import { JsonLd } from "@/components/json-ld"
import { formatDate, postHref, type Post } from "@/lib/posts"
import { SITE } from "@/lib/site"

export function GuideLayout({ post, faqs, children }: { post: Post; faqs: Faq[]; children: ReactNode }) {
  const modified = post.modified ?? post.date
  return (
    <div className="bg-white min-h-screen">
      <JsonLd
        data={{
          "@type": "BlogPosting",
          headline: post.title,
          description: post.excerpt,
          image: `${SITE.url}${post.image}`,
          datePublished: post.date,
          dateModified: modified,
          author: { "@id": `${SITE.url}/#organization` },
          publisher: { "@id": `${SITE.url}/#organization` },
          mainEntityOfPage: `${SITE.url}${postHref(post)}`,
        }}
      />
      <section className="relative py-28 bg-black text-white overflow-hidden">
        <Image src={post.image} alt="" fill priority className="object-cover opacity-30" />
        <div className="relative max-w-3xl mx-auto px-4">
          <Link href="/case-studies" className="mb-6 inline-flex items-center text-gray-300 hover:text-white">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Articles
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">{post.title}</h1>
          <p className="text-xl text-gray-300 leading-relaxed mb-6">{post.excerpt}</p>
          <p className="text-sm text-gray-300">
            Global Shield · Updated <time dateTime={modified}>{formatDate(modified)}</time>
          </p>
        </div>
      </section>

      <article className="max-w-3xl mx-auto px-4 py-16 text-lg leading-relaxed text-gray-700 [&_a]:text-black [&_a]:underline [&_h2]:mt-12 [&_h2]:mb-4 [&_h2]:text-3xl [&_h2]:font-bold [&_h2]:text-black [&_li]:mb-2 [&_p]:mb-5 [&_ul]:mb-6 [&_ul]:list-disc [&_ul]:pl-6">
        {children}
      </article>

      <div className="bg-gray-50">
        <FaqSection items={faqs} />
      </div>

      <section className="py-20 bg-black text-white text-center px-4">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Talk to us in confidence</h2>
        <p className="text-lg text-gray-300 mb-8 max-w-xl mx-auto">
          Tell us where, when and what concerns you. We will tell you what level of cover makes sense.
        </p>
        <Button size="lg" className="bg-white text-black hover:bg-gray-100" asChild>
          <Link href="/request">
            Request a Consultation
            <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </Button>
      </section>
    </div>
  )
}
