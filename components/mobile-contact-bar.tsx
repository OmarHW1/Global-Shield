import Link from "next/link"
import { Phone, Send } from "lucide-react"
import { TelegramIcon, WhatsAppIcon } from "@/components/message-buttons"
import { SITE } from "@/lib/site"

/** Fixed contact bar along the bottom of the screen on phones. */
export default function MobileContactBar() {
  const item = "flex flex-1 flex-col items-center justify-center gap-1 py-2 text-xs font-medium"
  return (
    <nav
      aria-label="Quick contact"
      className="fixed inset-x-0 bottom-0 z-50 flex border-t border-white/10 bg-black text-white pb-[env(safe-area-inset-bottom)] md:hidden print:hidden"
    >
      <a href={SITE.phoneHref} className={item}>
        <Phone className="h-5 w-5" aria-hidden="true" />
        Call
      </a>
      <a href={SITE.whatsappHref} target="_blank" rel="noopener noreferrer" className={`${item} text-[#25D366]`}>
        <WhatsAppIcon className="h-5 w-5" />
        <span className="text-white">WhatsApp</span>
      </a>
      <a href={SITE.telegramHref} target="_blank" rel="noopener noreferrer" className={`${item} text-[#229ED9]`}>
        <TelegramIcon className="h-5 w-5" />
        <span className="text-white">Telegram</span>
      </a>
      <Link href="/request" className={`${item} bg-white text-black`}>
        <Send className="h-5 w-5" aria-hidden="true" />
        Enquire
      </Link>
    </nav>
  )
}
