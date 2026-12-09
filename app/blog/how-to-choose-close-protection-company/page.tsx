import Link from "next/link"
import { GuideLayout } from "@/components/guide-layout"
import { postHref, posts } from "@/lib/posts"
import { pageMetadata } from "@/lib/site"

const post = posts.find((p) => p.slug === "how-to-choose-close-protection-company")!

export const metadata = pageMetadata({
  title: "How to Choose a Close Protection Company in the UK | Global Shield",
  description:
    "Check the SIA licence, ask about BS 8507, insurance and planning, and know the warning signs. A practical guide to hiring a bodyguard in the UK.",
  path: postHref(post),
  image: post.image,
  article: { published: post.date, modified: post.modified },
})

const faqs = [
  {
    q: "How do I check a bodyguard’s SIA licence?",
    a: "Use the register of licence holders linked from GOV.UK. Search with the officer’s 16-digit licence number, or their surname and other details. Check that the licence is for close protection and is in date.",
  },
  {
    q: "Does a door supervisor licence cover bodyguard work?",
    a: "No. Contracted bodyguard work needs a close protection licence. It works the other way round: a close protection licence also allows someone to work as a door supervisor or security guard.",
  },
  {
    q: "Should a bodyguard have a military or police background?",
    a: "It can be valuable, but it is not a licence requirement and does not guarantee the right fit. Ask about close protection experience in situations like yours, judgement and communication.",
  },
]

export default function ChooseCompanyPage() {
  return (
    <GuideLayout post={post} faqs={faqs}>
      <p>
        <strong>
          Start with three checks: every officer’s SIA close protection licence, the company’s insurance, and whether it
          asks enough about your situation before quoting.
        </strong>{" "}
        If any of those is missing, look elsewhere.
      </p>

      <h2>1. Check the SIA licence yourself</h2>
      <p>
        The Security Industry Authority (SIA) regulates private security in the UK. Anyone supplied under contract to
        guard a person against assault or injury needs a close protection licence. You can{" "}
        <a href="https://www.gov.uk/check-a-private-security-licence">check a licence on GOV.UK</a> using the officer’s
        16-digit number or personal details.
      </p>
      <p>
        If you plan to employ a bodyguard directly rather than through a company, the rules differ. Read the{" "}
        <a href="https://www.gov.uk/guidance/find-out-if-you-need-an-sia-licence">GOV.UK licensing guidance</a> first.
      </p>

      <h2>2. Ask which standards the company works to</h2>
      <p>
        BS 8507 is the British Standard for close protection services. The{" "}
        <a href="https://nsi.org.uk/your-home/close-protection/">National Security Inspectorate</a> describes it as a
        structured approach to confidentiality, threat analysis and protection. Ask whether the company follows the
        standard, and whether anyone independent has checked that. Those are two different things.
      </p>

      <h2>3. Ask for the paperwork</h2>
      <ul>
        <li>A current insurance certificate that covers close protection</li>
        <li>The company’s registered name and number, which you can look up at Companies House</li>
        <li>How officers are vetted before they work with clients</li>
        <li>A written contract and, if you want one, a non-disclosure agreement</li>
        <li>References, where client confidentiality allows</li>
      </ul>

      <h2>4. Notice what they ask you</h2>
      <p>
        A good company will want to know about your routine, the people with you, the places you are going, any previous
        incidents and what worries you. A firm that quotes without asking cannot have assessed your risk.
      </p>

      <h2>5. Meet the people, not just the salesperson</h2>
      <p>
        An officer may spend long days with you, your children or your colleagues. Ask to speak to the team leader before
        the job starts. Calm judgement and good manners matter as much as physical presence.
      </p>

      <h2>Warning signs</h2>
      <ul>
        <li>Offering armed bodyguards in the UK, where private officers do not carry firearms</li>
        <li>Refusing to share licence details</li>
        <li>Naming or hinting at other clients to impress you</li>
        <li>Promising that nothing can go wrong</li>
        <li>Pressing you to pay before anything is in writing</li>
      </ul>
      <p>
        For typical prices, see <Link href="/blog/bodyguard-cost-london">how much a bodyguard costs in London</Link>. To
        see how we work, visit our <Link href="/services/close-protection">close protection service</Link>.
      </p>
    </GuideLayout>
  )
}
