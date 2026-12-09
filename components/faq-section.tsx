import { JsonLd } from "@/components/json-ld"

export type Faq = { q: string; a: string }

export function FaqSection({ heading = "Frequently Asked Questions", items }: { heading?: string; items: Faq[] }) {
  return (
    <section className="py-24">
      <JsonLd
        data={{
          "@type": "FAQPage",
          mainEntity: items.map(({ q, a }) => ({
            "@type": "Question",
            name: q,
            acceptedAnswer: { "@type": "Answer", text: a },
          })),
        }}
      />
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold mb-6 text-black text-center">{heading}</h2>
        <div className="w-24 h-1 bg-black mx-auto mb-12" />
        <div className="divide-y divide-gray-200 border-y border-gray-200">
          {items.map(({ q, a }) => (
            <details key={q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 [&::-webkit-details-marker]:hidden">
                <h3 className="text-lg font-semibold text-black">{q}</h3>
                <span aria-hidden className="text-2xl leading-none text-gray-500 transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 pr-10 leading-relaxed text-gray-700">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
