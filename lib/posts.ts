export type Post = {
  slug: string
  title: string
  excerpt: string
  image: string
  category: "Guide" | "Industry Article" | "News Analysis"
  date: string
  modified?: string
}

/** Every article on the site. The articles page, homepage and sitemap all read from this list. */
export const posts: Post[] = [
  {
    slug: "bodyguard-cost-london",
    title: "How Much Does a Bodyguard Cost in London?",
    excerpt:
      "Typical UK day rates, what moves the price up or down, worked examples, and the questions to ask before accepting a quote.",
    image: "/images/professional-security-officers.jpg",
    category: "Guide",
    date: "2026-12-07",
  },
  {
    slug: "how-to-choose-close-protection-company",
    title: "How to Choose a Close Protection Company in the UK",
    excerpt:
      "How to check an SIA licence, what BS 8507 covers, the paperwork to ask for, and the warning signs to walk away from.",
    image: "/images/hero-security-team.jpg",
    category: "Guide",
    date: "2026-12-07",
  },
  {
    slug: "residential-security-2025-london-homes",
    title: "Residential Security: Protecting London’s Luxury Homes",
    excerpt:
      "Today’s threats blend physical and digital risk. Here’s how households harden estates without disrupting family life.",
    image: "/luxury-residential-estate-with-security.jpg",
    category: "Industry Article",
    date: "2025-09-03",
  },
  {
    slug: "rolex-ripper-gangs-london-elite",
    title: "The Rise of “Rolex Ripper” Attacks in London: What HNWIs Need to Know",
    excerpt: "How luxury watch thieves choose targets, when people are most exposed, and practical ways to reduce the risk.",
    image: "/images/luxury-gold-rolex-watch.jpg",
    category: "Industry Article",
    date: "2025-09-03",
  },
  {
    slug: "knightsbridge-watch-attack-analysis",
    title: "Knightsbridge Stabbing: Personal Security Lessons for Central London",
    excerpt: "What the July 2025 attack on Seville Street shows about exposure between venues and vehicles.",
    image: "/images/harrods-knightsbridge-night.jpg",
    category: "News Analysis",
    date: "2025-08-13",
    modified: "2026-12-07",
  },
  {
    slug: "george-clarke-knifepoint-robbery-analysis",
    title: "George Clarke Knifepoint Robbery: Why Public Figures Need Close Protection",
    excerpt: "A TV presenter was robbed at knifepoint near Oxford Circus. What it shows about risk for recognisable people.",
    image: "/london-street-scene-with-security-professional.jpg",
    category: "News Analysis",
    date: "2025-01-20",
    modified: "2026-12-07",
  },
  {
    slug: "richmond-jewellery-raid-analysis",
    title: "Richmond Watch Shop Robbery: Security Lessons for High-Value Retailers",
    excerpt: "What luxury retailers can learn about access control, staffing and protecting the people behind the counter.",
    image: "/luxury-jewellery-store-security.jpg",
    category: "News Analysis",
    date: "2025-01-18",
    modified: "2026-12-07",
  },
  {
    slug: "residential-security-team-benefits",
    title: "Why Every High-Net-Worth Family Should Consider a Residential Security Team",
    excerpt: "What a residential security team does, how it is staffed, and how to introduce one into a family home.",
    image: "/luxury-residential-estate-with-security.jpg",
    category: "Industry Article",
    date: "2025-01-16",
  },
  {
    slug: "st-johns-wood-mansion-heist-analysis",
    title: "St John’s Wood Mansion Heist: How a Residential Security Team Reduces the Risk",
    excerpt: "More than £10 million of jewellery was taken from a London home. Where alarms and cameras fall short on their own.",
    image: "/images/st-johns-wood-mansion.jpg",
    category: "News Analysis",
    date: "2025-01-15",
    modified: "2026-12-07",
  },
]

export const postHref = (post: Post) => `/blog/${post.slug}`

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })
