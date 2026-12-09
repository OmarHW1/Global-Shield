import Link from "next/link"
import Image from "next/image"
import { Instagram } from "lucide-react"
import { SERVICES, SITE } from "@/lib/site"

export default function Footer() {
  return (
    <footer className="bg-black text-white py-16">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-5 gap-8">
          {/* Logo and Motto */}
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center space-x-2 mb-4" aria-label="Global Shield Protection home">
              <Image
                src="/images/c2-white-logo.png"
                alt="Global Shield Protection logo"
                width={36}
                height={36}
                className="h-9 w-9 object-contain bg-transparent"
              />
              <div>
                <div className="font-bold text-xl">Global Shield Close Protection</div>
                <div className="text-sm text-gray-400 -mt-1">
                  Bespoke Close Protection | International Risk Management
                </div>
              </div>
            </Link>
            <p className="text-gray-400 leading-relaxed max-w-md">
              Precision, Discretion, Peace of Mind. Elite protection services for high-net-worth individuals,
              celebrities, executives, and diplomats worldwide.
            </p>
          </div>

          {/* Quick Navigation */}
          <div>
            <h3 className="font-bold text-lg mb-4">Quick Links</h3>
            <div className="space-y-2">
              {[
                { href: "/", label: "Home" },
                { href: "/about", label: "About" },
                { href: "/services", label: "Services" },
                { href: "/testimonials", label: "Testimonials" },
                { href: "/case-studies", label: "Articles" },
                { href: "/contact", label: "Contact" },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block text-gray-400 hover:text-white transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-bold text-lg mb-4">Services</h3>
            <div className="space-y-2">
              <Link
                href="/close-protection-london"
                className="block text-gray-400 hover:text-white transition-colors"
              >
                Close Protection London
              </Link>
              {SERVICES.map((service) => (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="block text-gray-400 hover:text-white transition-colors"
                >
                  {service.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-bold text-lg mb-4">Contact</h3>
            <div className="space-y-2 text-gray-400">
              <p>London, United Kingdom</p>
              <p>24/7 Phone Line</p>
              <p>
                <a href={SITE.phoneHref} className="hover:text-white transition-colors">
                  {SITE.phoneDisplay}
                </a>
              </p>
              <p>
                <a href={`mailto:${SITE.email}`} className="hover:text-white transition-colors break-words">
                  {SITE.email}
                </a>
              </p>
            </div>

            {/* Social Icons */}
            <div className="flex space-x-4 mt-6">
              <Link
                href="https://www.instagram.com/global.shield.protection/"
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-6 h-6" />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} Global Shield Close Protection. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="/privacy" className="text-gray-400 hover:text-white text-sm transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-gray-400 hover:text-white text-sm transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
