import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { FaqSection } from "@/components/faq-section"
import { ServiceJsonLd } from "@/components/json-ld"
import { pageMetadata, SITE } from "@/lib/site"

const description =
  "Hire SIA-licensed close protection officers in London for visits, events, business and family life. Based in London, with secure transport and home security."

export const metadata = pageMetadata({
  title: "Close Protection London | Hire a Bodyguard | Global Shield",
  description,
  path: "/close-protection-london",
  image: "/images/london-cityscape-hero.jpg",
})

const situations = [
  {
    title: "Visiting London",
    text: "Airport arrival, hotel transfers, shopping, restaurants and sightseeing, planned as one joined-up visit for you and your family.",
  },
  {
    title: "Business and meetings",
    text: "Low-profile officers for executives attending meetings, conferences, court hearings or sensitive negotiations.",
  },
  {
    title: "Events and nightlife",
    text: "Arrivals, departures and time inside the venue, coordinated with the door team, your driver and your guests.",
  },
  {
    title: "Family and home",
    text: "Support for school runs, daily routines and the home itself, working alongside household staff.",
  },
]

const areas = [
  { name: "Mayfair & Knightsbridge", text: "Luxury shops, hotels and restaurants mean short walks on busy pavements. We focus on where the car stops, which door you use and how long you wait outside." },
  { name: "Kensington, Chelsea & Belgravia", text: "Often a mix of home, school and social plans. Varying routes and timings matters as much as having someone beside you." },
  { name: "St John’s Wood, Hampstead & Highgate", text: "Larger private homes on quieter streets. Personal protection often works best alongside residential security." },
  { name: "The City & Canary Wharf", text: "Corporate buildings have their own security and access rules, so we agree arrangements with reception and building teams beforehand." },
]

const steps = [
  { title: "Confidential call", text: "You tell us the dates, places, people involved and what concerns you." },
  { title: "Risk assessment", text: "We look at where you are exposed and recommend a level of cover." },
  { title: "Plan and team", text: "Routes, venues, vehicles and officers are agreed with you before the start." },
  { title: "Protection", text: "Your team adapts as your plans change and keeps the arrangements under review." },
]

const faqs = [
  {
    q: "How quickly can I hire a bodyguard in London?",
    a: "It depends on the dates, risk and team size. Call us as early as you can. If it is urgent, phone rather than use the form and we will tell you what is possible. If you are in immediate danger, call 999 first.",
  },
  {
    q: "How much does close protection cost in London?",
    a: "London providers commonly advertise around £500 to £1,000 per officer per day, plus VAT and expenses. We give you a quote for your own requirements after a confidential conversation.",
  },
  {
    q: "Can I arrange protection for someone else?",
    a: "Yes. Personal assistants, family offices, agents and event organisers can arrange protection on behalf of a client or family member.",
  },
  {
    q: "Do I need a car as well as a bodyguard?",
    a: "Often it helps. A separate security driver can keep the vehicle ready while the officer stays with you. For a short, low-risk visit you may not need both.",
  },
]

export default function CloseProtectionLondonPage() {
  return (
    <div className="bg-white">
      <ServiceJsonLd name="Close Protection in London" description={description} path="/close-protection-london" />

      <section className="relative py-32 bg-black text-white overflow-hidden">
        <Image src="/images/london-cityscape-hero.jpg" alt="Central London street at night" fill priority className="object-cover opacity-40" />
        <div className="relative max-w-6xl mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">Close Protection in London</h1>
            <div className="w-24 h-1 bg-white mb-8" />
            <p className="text-xl text-gray-200 mb-8 leading-relaxed">
              SIA-licensed close protection officers for private clients, families, executives and public figures. We are
              based in London and plan around how you actually live, work and travel here.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-white text-black hover:bg-gray-100" asChild>
                <Link href="/request">
                  Request a Consultation
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white bg-transparent hover:bg-white hover:text-black" asChild>
                <a href={SITE.phoneHref}>
                  <Phone className="mr-2 w-5 h-5" />
                  {SITE.phoneDisplay}
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-12">When people hire a bodyguard in London</h2>
          <div className="grid md:grid-cols-2 gap-x-16 gap-y-10">
            {situations.map((item) => (
              <div key={item.title} className="border-t-2 border-black pt-5">
                <h3 className="text-xl font-bold text-black mb-2">{item.title}</h3>
                <p className="text-gray-700 leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">Every part of London is different</h2>
          <p className="text-lg text-gray-600 max-w-3xl mb-12">
            The right plan for a Mayfair dinner is not the right plan for a family home in Hampstead. These are some of the
            things we think about.
          </p>
          <div className="divide-y divide-gray-300 border-y border-gray-300">
            {areas.map((area) => (
              <div key={area.name} className="grid md:grid-cols-3 gap-2 md:gap-8 py-6">
                <h3 className="text-lg font-bold text-black">{area.name}</h3>
                <p className="md:col-span-2 text-gray-700 leading-relaxed">{area.text}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-gray-700">
            Worried about wearing a watch or jewellery in central London? Read our guide to{" "}
            <Link href="/blog/rolex-ripper-gangs-london-elite" className="text-black underline">
              luxury watch theft and how to reduce the risk
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-12">How it works</h2>
          <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {steps.map((step, i) => (
              <li key={step.title}>
                <div className="text-3xl font-bold text-gray-400 mb-3">{i + 1}</div>
                <h3 className="text-lg font-bold text-black mb-2">{step.title}</h3>
                <p className="text-gray-700 leading-relaxed">{step.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-12 text-gray-700">
            Protection can be combined with{" "}
            <Link href="/services/secure-transport" className="text-black underline">secure transport</Link>,{" "}
            <Link href="/services/residential-security" className="text-black underline">residential security</Link> and{" "}
            <Link href="/services/travel-security" className="text-black underline">travel security</Link>. New to this?
            Start with{" "}
            <Link href="/blog/how-to-choose-close-protection-company" className="text-black underline">
              how to choose a close protection company
            </Link>
            .
          </p>
        </div>
      </section>

      <div className="bg-gray-50">
        <FaqSection heading="Close Protection London FAQs" items={faqs} />
      </div>

      <section className="py-20 bg-black text-white text-center px-4">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Planning a visit or an event?</h2>
        <p className="text-lg text-gray-300 mb-8">Tell us the dates and we will recommend the right level of cover.</p>
        <Button size="lg" className="bg-white text-black hover:bg-gray-100" asChild>
          <Link href="/request">Request a Consultation</Link>
        </Button>
      </section>
    </div>
  )
}
