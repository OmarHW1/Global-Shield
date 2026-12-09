import Link from "next/link"
import { GuideLayout } from "@/components/guide-layout"
import { postHref, posts } from "@/lib/posts"
import { pageMetadata } from "@/lib/site"

const post = posts.find((p) => p.slug === "bodyguard-cost-london")!

export const metadata = pageMetadata({
  title: "How Much Does a Bodyguard Cost in London? (2026 Guide)",
  description:
    "London bodyguards are commonly advertised at £500 to £1,000 per officer per day plus VAT. See what changes the price, with worked examples.",
  path: postHref(post),
  image: post.image,
  article: { published: post.date, modified: post.modified },
})

const examples = [
  { job: "One officer, one day", days: "1 officer-day", range: "£500 – £1,000" },
  { job: "One officer, three-day London visit", days: "3 officer-days", range: "£1,500 – £3,000" },
  { job: "Two officers, one evening event (charged as a day)", days: "2 officer-days", range: "£1,000 – £2,000" },
  { job: "24-hour cover, one officer per 12-hour shift", days: "2 officer-days", range: "£1,000 – £2,000 per day" },
]

const faqs = [
  {
    q: "Can I hire a bodyguard by the hour?",
    a: "Some firms quote hourly, but a day rate is more common because planning, travel and preparation take time even for a short job. Ask what the minimum booking is.",
  },
  {
    q: "Is VAT added to the price?",
    a: "Usually. A VAT-registered company adds VAT at the standard rate, currently 20%. Check whether a quote includes it before comparing prices.",
  },
  {
    q: "Is a cheaper quote always a bad sign?",
    a: "Not always, but ask why. Confirm that the officer holds a valid SIA close protection licence, that insurance is in place, and that planning time is included.",
  },
]

export default function BodyguardCostPage() {
  return (
    <GuideLayout post={post} faqs={faqs}>
      <p>
        <strong>
          London providers commonly advertise bodyguards at around £500 to £1,000 per officer per day, plus VAT and
          expenses.
        </strong>{" "}
        That works out at roughly £40 to £80 an hour over a 12-hour day. Some firms advertise lower starting prices, and
        higher-risk or specialist work costs more.
      </p>
      <p>
        These are guide prices published by a range of UK providers, checked in December 2026. They are not a quote from
        Global Shield. We price each assignment once we understand it.
      </p>

      <h2>Worked examples</h2>
      <p>Each example multiplies the £500 to £1,000 guide range by the number of officer-days. VAT and expenses are extra.</p>
      <div className="mb-8 overflow-x-auto">
        <table className="w-full text-left text-base">
          <thead className="border-b-2 border-black text-black">
            <tr>
              <th className="py-3 pr-4">Assignment</th>
              <th className="hidden sm:table-cell py-3 pr-4">Cover</th>
              <th className="py-3">Guide range</th>
            </tr>
          </thead>
          <tbody>
            {examples.map((row) => (
              <tr key={row.job} className="border-b border-gray-200">
                <td className="py-3 pr-4">{row.job}</td>
                <td className="hidden sm:table-cell py-3 pr-4">{row.days}</td>
                <td className="py-3 font-semibold text-black">{row.range}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>What changes the price</h2>
      <ul>
        <li>
          <strong>Risk.</strong> A specific threat needs more planning and often a larger team than general reassurance.
        </li>
        <li>
          <strong>Hours.</strong> One person cannot stay alert around the clock, so 24-hour cover needs at least two
          shifts.
        </li>
        <li>
          <strong>Skills.</strong> Languages, advanced driving, medical training or specialist protection experience can
          raise the rate.
        </li>
        <li>
          <strong>Notice.</strong> Short-notice bookings limit who is available and how much can be checked in advance.
        </li>
        <li>
          <strong>Length.</strong> A longer assignment may attract a better day rate than a single day.
        </li>
        <li>
          <strong>Travel.</strong> Flights, hotels, meals and vehicles are normally charged on top.
        </li>
      </ul>

      <h2>What a proper quote should include</h2>
      <ul>
        <li>The number of officers, their hours and what happens if you run over</li>
        <li>Whether planning and advance visits are included</li>
        <li>Vehicles and drivers, if you need them</li>
        <li>Expenses, VAT and cancellation terms</li>
        <li>Confirmation of licensing and insurance</li>
      </ul>
      <p>
        Be careful with any firm that gives a fixed price without asking about your situation. Our guide on{" "}
        <Link href="/blog/how-to-choose-close-protection-company">how to choose a close protection company</Link> covers
        the checks to make first.
      </p>

      <h2>How to keep the cost sensible</h2>
      <p>
        You may not need an officer beside you all day. Protection can be concentrated on the moments when you are most
        exposed, such as arrivals, departures and public appearances. A{" "}
        <Link href="/services/secure-transport">security driver</Link> may be enough for some days, and{" "}
        <Link href="/services/residential-security">improvements at home</Link> may reduce the cover you need elsewhere.
      </p>
    </GuideLayout>
  )
}
