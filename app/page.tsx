import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Shield,
  Users,
  Globe,
  Clock,
  Award,
  Eye,
  Car,
  Home,
  Plane,
  UserCheck,
  Search,
  Star,
  ArrowRight,
  ShieldCheck,
  Lock,
  MapPin,
  Phone,
} from "lucide-react"
import Image from "next/image"
import { HeroRightModule } from "@/components/hero-right-modules"
import { FaqSection } from "@/components/faq-section"
import { formatDate, postHref, posts } from "@/lib/posts"
import { pageMetadata, SITE } from "@/lib/site"

export const metadata = pageMetadata({
  title: "Close Protection & Bodyguards in London | Global Shield",
  description:
    "SIA-licensed bodyguards, residential security, secure transport and travel security for private clients, executives and public figures. Based in London.",
  path: "/",
})

const faqs = [
  {
    q: "What is the difference between a bodyguard and a close protection officer?",
    a: "They describe the same job. Close protection officer, or close protection operative, is the professional term used in the UK, and close protection is the name of the SIA licence. The work covers planning, route checks and spotting problems early, as well as staying physically close to the client.",
  },
  {
    q: "How much does a bodyguard cost in London?",
    a: "London providers commonly publish guide prices of around £500 to £1,000 per officer per day, plus VAT and expenses. The final figure depends on risk, hours, team size and travel. We quote for each assignment after a confidential conversation.",
  },
  {
    q: "Are bodyguards in the UK armed?",
    a: "No. Private close protection officers in the UK do not carry firearms. Protection relies on planning, awareness, positioning and moving the client away from danger.",
  },
  {
    q: "Can I hire close protection for a single day or event?",
    a: "Yes. Protection can be arranged for a single event, a visit to London, a trip abroad or on a continuing basis. Tell us the dates, locations and any specific concerns so we can recommend the right level of cover.",
  },
  {
    q: "Will my enquiry stay confidential?",
    a: "Yes. Enquiries are treated as confidential and we can work under a non-disclosure agreement. If you would rather not use a form, you can reach us on Signal, WhatsApp or Telegram.",
  },
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative flex items-center text-white overflow-hidden lg:min-h-[calc(100vh-4rem)]">
        <div className="absolute inset-0">
          <Image
            src="/images/london-financial-district-hero.jpg"
            alt="London Financial District"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/70 to-black/50" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 py-16 lg:py-20 w-full">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <Image
                src="/images/c2-white-logo.png"
                alt="Global Shield Close Protection logo"
                width={96}
                height={96}
                className="w-16 h-16 md:w-20 md:h-20 object-contain mb-6"
                priority
              />
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-gray-300 mb-4">
                Precision. Discretion. Peace of Mind.
              </p>
              <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                Close Protection in London
                <span className="block text-gray-300">and Worldwide</span>
              </h1>
              <p className="text-lg text-gray-200 leading-relaxed mb-8 max-w-lg">
                SIA-licensed close protection officers for private clients, families, executives and public figures,
                with residential security, secure transport and travel security.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-white text-black hover:bg-gray-100 px-8 text-lg font-medium" asChild>
                  <Link href="/request">Request Protection</Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-black px-8 text-lg font-medium bg-transparent"
                  asChild
                >
                  <a href={SITE.phoneHref}>
                    <Phone className="mr-2 w-5 h-5" />
                    {SITE.phoneDisplay}
                  </a>
                </Button>
              </div>
            </div>

            <div>
              <HeroRightModule type="mini-request" />
            </div>
          </div>
        </div>
      </section>

      {/* Trust Strip */}
      <section aria-label="Why clients trust us" className="bg-black text-white border-t border-white/10">
        <ul className="max-w-6xl mx-auto px-4 py-6 grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-5">
          {[
            { icon: ShieldCheck, title: "SIA-licensed officers", text: "Every officer licensed for close protection" },
            { icon: Lock, title: "Strictly confidential", text: "NDAs available on request" },
            { icon: Clock, title: "24/7 phone line", text: "Call or message at any hour" },
            { icon: MapPin, title: "London based", text: "UK and international cover" },
          ].map((item) => (
            <li key={item.title} className="flex items-start gap-3">
              <item.icon className="w-6 h-6 shrink-0 text-gray-300 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-semibold leading-snug">{item.title}</p>
                <p className="text-sm text-gray-400 leading-snug">{item.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* About Snapshot */}
      <section className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-black">Elite Protection Services</h2>
            <div className="w-24 h-1 bg-black mx-auto mb-8" />
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Global Shield Protection delivers world-class close protection services to high-net-worth individuals,
              celebrities, executives, and diplomats. Our team of military trained operatives provides discreet,
              professional security solutions tailored to your unique requirements.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-white" />
              </div>
              <div className="text-4xl font-bold text-black mb-2">SIA</div>
              <div className="text-gray-600 font-medium">Licensed Officers</div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-white" />
              </div>
              <div className="text-4xl font-bold text-black mb-2">50+</div>
              <div className="text-gray-600 font-medium">VIP Clients</div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe className="w-8 h-8 text-white" />
              </div>
              <div className="text-4xl font-bold text-black mb-2">Global</div>
              <div className="text-gray-600 font-medium">Reach</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-black">Our Services</h2>
            <div className="w-24 h-1 bg-black mx-auto mb-8" />
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive security solutions tailored to your specific needs and risk profile.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Shield,
                title: "Close Protection",
                desc: "Personal bodyguard services for high-risk individuals",
                slug: "close-protection",
              },
              {
                icon: Car,
                title: "Secure Transport",
                desc: "Specialist vehicles and secure transportation solutions",
                slug: "secure-transport",
              },
              {
                icon: Home,
                title: "Residential Security",
                desc: "Comprehensive home and property protection",
                slug: "residential-security",
              },
              {
                icon: Plane,
                title: "Travel Security",
                desc: "International travel risk assessment and protection",
                slug: "travel-security",
              },
              {
                icon: UserCheck,
                title: "Celebrity & VIP Protection",
                desc: "Discreet protection for public figures and celebrities",
                slug: "celebrity-vip-escort",
              },
              {
                icon: Search,
                title: "Intelligence & Surveillance",
                desc: "Threat assessment and intelligence gathering",
                slug: "intelligence-surveillance",
              },
            ].map((service, index) => (
              <Link key={index} href={`/services/${service.slug}`}>
                <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300 cursor-pointer">
                  <CardContent className="p-8 text-center">
                    <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-6">
                      <service.icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-bold mb-4 text-black">{service.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{service.desc}</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-black">Why Choose Global Shield</h2>
            <div className="w-24 h-1 bg-black mx-auto mb-8" />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Award,
                title: "Professionally Trained",
                desc: "Elite personnel with proven military and security backgrounds",
              },
              {
                icon: Eye,
                title: "Confidential & NDA Compliant",
                desc: "Absolute discretion and confidentiality guaranteed",
              },
              {
                icon: Clock,
                title: "24/7 International Coverage",
                desc: "Round-the-clock protection wherever you are",
              },
              {
                icon: Shield,
                title: "Tailored Risk Assessments",
                desc: "Tailored security solutions for your unique needs",
              },
            ].map((feature, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-6">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-4 text-black">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SEO: Educational + City Coverage */}
      <section className="py-20 bg-gray-50" aria-label="Close protection guide and global city coverage">
        <div className="max-w-6xl px-4 mx-auto py-0">
          <header className="mb-12 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
              Close Protection Explained — How It Works & Where We Operate
            </h2>
            <div className="w-24 h-1 bg-black mx-auto mb-8" />
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              A comprehensive guide to close protection for high-profile clients, plus operational insights for{" "}
              <strong>London</strong>, <strong>Paris</strong>, <strong>Monaco</strong>, <strong>Mykonos</strong>.
            </p>
          </header>

          <div className="prose prose-lg prose-gray max-w-4xl mx-auto">
            {/* What is Close Protection */}
            <h3 className="text-2xl font-bold text-black mb-4 mt-12">What Is Close Protection?</h3>
            <p className="text-gray-700 leading-relaxed mb-6 font-normal">
              <strong>Close protection</strong>, often referred to as <strong>bodyguard services</strong> or{" "}
              <strong>personal security</strong>, is the professional discipline of safeguarding a client’s life,
              privacy, and freedom of movement through advanced security measures. Our{" "}
              <strong>SIA-licensed close protection officers</strong> (CPOs) combine discreet physical presence with{" "}
              <strong>proactive risk assessment</strong> and <strong>operational planning</strong> to deter threats
              before they materialise. This ensures our clients can maintain their lifestyle and business activities
              while remaining <strong>safe</strong> and <strong>secure</strong>.
            </p>
            <p className="text-gray-700 leading-relaxed mb-8">
              Unlike general security guards, <strong>close protection services</strong> integrate{" "}
              <strong>route planning</strong>, <strong>protective surveillance</strong>,{" "}
              <strong>secure transportation</strong>, <strong>residential security</strong>, and{" "}
              <strong>travel risk management</strong> into a single, intelligence-led operation. This holistic approach
              addresses vulnerabilities across every aspect of a client’s daily routine, whether in the UK or abroad.
            </p>

            {/* Who needs CP */}
            <h3 className="text-2xl font-bold text-black mb-4 mt-12">Who Needs Close Protection Services?</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              Typical beneficiaries include <strong>business executives</strong>,{" "}
              <strong>celebrities and public figures</strong>, <strong>high-net-worth families</strong>,{" "}
              <strong>diplomats and government officials</strong>, and{" "}
              <strong>individuals facing specific threats</strong>. Protection becomes particularly crucial during
              international travel, public appearances, high-value asset movements, and periods of elevated risk
              exposure.
            </p>
            <p className="text-gray-700 leading-relaxed mb-8">
              If your profile, daily routine, or schedule follows predictable patterns,{" "}
              <strong>a tailored protection plan</strong> significantly reduces opportunities for{" "}
              <strong>hostile surveillance</strong> and <strong>targeted criminal activity</strong>. Our risk
              assessments identify vulnerabilities that clients may not have considered, from digital footprints to
              routine travel routes.
            </p>

            {/* How we operate */}
            <h3 className="text-2xl font-bold text-black mb-4 mt-12">How Our Protection Services Work</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              Every assignment begins with a confidential consultation and comprehensive risk assessment tailored to
              your specific circumstances. We combine protective surveillance, strategic movement planning, and{" "}
              <a href="/services/secure-transport" className="text-black underline hover:text-gray-700">
                secure transport solutions
              </a>{" "}
              to control exposure points whilst maintaining operational flexibility.
            </p>
            <p className="text-gray-700 leading-relaxed mb-8">
              Our{" "}
              <a href="/services/close-protection" className="text-black underline hover:text-gray-700">
                close protection officers
              </a>{" "}
              provide an adaptable security shield around principals, adjusting their posture based on threat levels and
              environmental factors. Where appropriate, we integrate{" "}
              <a href="/services/residential-security" className="text-black underline hover:text-gray-700">
                residential security measures
              </a>{" "}
              to create secure home environments and reduce overall attack surfaces.
            </p>

            {/* Why Global Shield */}
            <h3 className="text-2xl font-bold text-black mb-4 mt-12">Why Choose Global Shield Close Protection</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              Our protection teams consist of <strong>highly trained security professionals</strong> with specialist
              skills in <strong>risk assessment</strong>, <strong>threat prevention</strong>, and{" "}
              <strong>close protection</strong>. They operate under strict confidentiality agreements and uphold the
              highest professional standards. We adapt our operational posture—from discreet plain clothes deployment to
              a visible deterrent presence—according to your lifestyle, venue requirements, and media sensitivity.
            </p>
            <p className="text-gray-700 leading-relaxed mb-8">
              The result is measured, unobtrusive protection that enables normal life whilst materially reducing
              security risks. Our approach prioritises <strong>discretion</strong> and <strong>professionalism</strong>,
              ensuring that protection enhances rather than restricts your daily activities and business operations.
            </p>

            {/* City-specific coverage */}
            <h3 className="text-2xl font-bold text-black mb-4 mt-12">
              Close Protection by City: Global Operational Insights
            </h3>
            <p className="text-gray-700 leading-relaxed mb-8">
              We provide close protection services in <strong>London</strong>, across the{" "}
              <strong>United Kingdom</strong>, and <strong>internationally</strong> through our global network. Below
              are operational insights for key cities where we regularly deploy protection teams, helping clients
              understand location-specific security considerations.
            </p>

            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div>
                <h4 className="text-xl font-semibold text-black mb-3">
                  <Link href="/close-protection-london" className="underline hover:text-gray-700">
                    London, United Kingdom
                  </Link>
                </h4>
                <p className="text-gray-700 leading-relaxed mb-4">
                  London's security landscape includes targeted luxury watch robberies in Mayfair, hostile surveillance
                  near high-end retail districts, and persistent paparazzi pressure outside premium hotels and
                  entertainment venues. Our London close protection teams coordinate secure arrivals and departures,
                  strategic vehicle positioning, and venue liaison to maintain client privacy whilst managing
                  operational pace.
                </p>
              </div>

              <div>
                <h4 className="text-xl font-semibold text-black mb-3">Paris, France</h4>
                <p className="text-gray-700 leading-relaxed mb-4">
                  High-footfall tourist zones and fashion industry events demand precise movement control and crowd
                  management expertise. Our Paris operations focus on discreet hotel exits, secure routing along the
                  Right Bank and Left Bank, and comprehensive contingency planning around protest activity and public
                  demonstrations that can disrupt travel plans.
                </p>
              </div>

              <div>
                <h4 className="text-xl font-semibold text-black mb-3">Monaco</h4>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Monaco's seasonal population density, marina access requirements, and high-profile event calendar
                  (including Grand Prix week) necessitate layered security assets. Our Monaco protection services
                  encompass close protection officers, yacht access control, and secure transfers between private
                  villas, heliports, and luxury hotels throughout the principality.
                </p>
              </div>

              <div>
                <h4 className="text-xl font-semibold text-black mb-3">Mykonos, Greece</h4>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Mykonos’ vibrant nightlife, luxury villas, and busy summer crowds create a unique security landscape. 
                  High-profile visitors and seasonal congestion can heighten risks of opportunistic crime and privacy breaches. 
                  We provide discreet close protection and secure transport solutions, tailored to the island’s environment, 
                  ensuring both safety and unobtrusive service.
                </p>
              </div>
            </div>

            {/* Enhanced CTA inside the text block */}
            <div className="bg-gradient-to-r from-black to-gray-800 p-8 rounded-lg border border-gray-200 mt-12 text-white">
              <div className="flex items-start space-x-4">
                <div className="flex-1">
                  <h4 className="text-xl font-bold mb-3 text-white">Ready to Secure Your Next Move?</h4>
                  <p className="text-gray-200 leading-relaxed mb-6">
                    Whether you're planning international travel, hosting a high-profile event, or need ongoing
                    protection, our expert team provides tailored security solutions that adapt to your lifestyle and
                    requirements.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href="/services"
                      className="inline-flex items-center justify-center px-6 py-3 bg-white text-black font-medium rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      <Eye className="w-4 h-4 mr-2" />
                      Explore Protection Services
                    </a>
                    <a
                      href="/request"
                      className="inline-flex items-center justify-center px-6 py-3 border border-white/30 text-white font-medium rounded-lg hover:bg-white/10 transition-colors"
                    >
                      <Clock className="w-4 h-4 mr-2" />
                      Request Consultation
                    </a>
                  </div>
                  <p className="text-xs text-gray-400 mt-3">
                    Confidential consultation • 2-hour response time • No obligation
                  </p>
                </div>
              </div>
            </div>

            {/* Related Reading */}
            <div className="mt-12 pt-8 border-t border-gray-200">
              <h4 className="text-lg font-semibold text-black mb-4">Related Reading</h4>
              <ul className="space-y-2">
                <li>
                  <Link href="/case-studies" className="text-black underline hover:text-gray-700">
                    Security Articles and News Analysis
                  </Link>
                </li>
                <li>
                  <Link href="/blog/bodyguard-cost-london" className="text-black underline hover:text-gray-700">
                    How Much Does a Bodyguard Cost in London?
                  </Link>
                </li>
                <li>
                  <Link href="/testimonials" className="text-black underline hover:text-gray-700">
                    Client Testimonials
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Security Guides & Analysis */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-black">Security Guides & Analysis</h2>
            <div className="w-24 h-1 bg-black mx-auto mb-8" />
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Practical guides and analysis of incidents in London, and what they mean for your own security.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {posts.slice(0, 6).map((post) => (
              <Link key={post.slug} href={postHref(post)} className="group">
                <Card className="h-full border-0 shadow-lg transition-shadow hover:shadow-xl overflow-hidden">
                  <Image
                    src={post.image}
                    alt=""
                    width={600}
                    height={400}
                    className="h-44 w-full object-cover"
                  />
                  <CardContent className="p-6">
                    <p className="mb-2 text-sm text-gray-500">
                      {post.category} · {formatDate(post.modified ?? post.date)}
                    </p>
                    <h3 className="mb-2 font-bold text-black group-hover:underline">{post.title}</h3>
                    <p className="leading-relaxed text-gray-600">{post.excerpt}</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>

          <div className="text-center">
            <Link href="/case-studies">
              <Button size="lg" className="bg-black text-white hover:bg-gray-800 px-8 py-4 text-lg font-medium">
                Read All Articles
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-black">Client Testimonials</h2>
            <div className="w-24 h-1 bg-black mx-auto mb-8" />
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg">
              <CardContent className="p-8">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-black text-black" />
                  ))}
                </div>
                <p className="text-gray-600 mb-4 leading-relaxed italic">
                  "Really impressed with your professionalism and the quality of your work. They did also mention your
                  attire and the way you handled things on the job, which they appreciated."
                </p>
                <div className="font-medium text-black">- PA of an UHNWI</div>
                <div className="border-t pt-3">
                  <p className="text-gray-600 mb-4 leading-relaxed italic">"Very Professional"</p>
                  <div className="font-medium text-black">- HNWI</div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardContent className="p-8">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-black text-black" />
                  ))}
                </div>
                <p className="text-gray-600 mb-6 leading-relaxed italic">
                  "A selection of top experienced drivers from United International Chauffeurs, Scotland had the
                  pleasure of working closely with Global Shield Ltd on a 4 day VIP visit to Scotland. A thoroughly
                  enjoyable experience for the driving team working closely with such a consummate professional team."
                </p>
                <div className="font-medium text-black">United International Chauffeurs, Scotland</div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardContent className="p-8">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-black text-black" />
                  ))}
                </div>
                <p className="text-gray-600 mb-6 leading-relaxed italic">
                  "The team’s professionalism, attention to detail, and ability to operate seamlessly in high-pressure
                  environments were exceptional. A first-class service from start to finish.."
                </p>
                <div className="font-medium text-black">Executive Producer</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <FaqSection heading="Close Protection FAQs" items={faqs} />

      {/* Join Us - Recruitment */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-black">Join Us</h2>
            <div className="w-24 h-1 bg-black mx-auto mb-8" />
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Are you an elite security professional looking to join the world's most prestigious protection team? We're
              always seeking exceptional individuals with military, law enforcement, or specialised security
              backgrounds.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-black mb-4">What We're Looking For</h3>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-black rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    Military or law enforcement background preferred
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-black rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    SIA Close Protection License (or ability to obtain)
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-black rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    Exceptional physical fitness and mental resilience
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-black rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    Impeccable presentation and communication skills
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-black rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    Ability to travel internationally at short notice
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-black rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    Absolute discretion and confidentiality
                  </li>
                </ul>
              </div>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-bold text-black mb-6 text-center">Ready to Apply?</h3>
              <p className="text-gray-600 mb-6 text-center leading-relaxed">
                Send us your CV and cover letter. We'll review your application and contact qualified candidates for a
                confidential interview.
              </p>

              <div className="space-y-4">
                <div className="text-center">
                  <p className="text-sm text-gray-500">
                    Email your application to: <br />
                    <a
                      href="mailto:careers@globalshield.co.uk"
                      className="text-black font-medium hover:underline"
                    >
                      careers@globalshield.co.uk
                    </a>
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-200">
                <p className="text-xs text-gray-500 text-center">
                  All applications are treated with strict confidentiality. Only successful candidates will be
                  contacted.
                  {" "}Please apply by email only.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-24 bg-black text-white">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Need Trusted Protection?</h2>
          <p className="text-xl text-gray-300 mb-8 leading-relaxed">
            Whether in the UK or abroad, book a free confidential consultation today and discover how we can protect
            what matters most to you.
          </p>
          <Link href="/request">
            <Button size="lg" className="bg-white text-black hover:bg-gray-100 px-8 py-4 text-lg font-medium">
              Schedule Consultation
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}
