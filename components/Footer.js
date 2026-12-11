import { Star, Mail, Phone } from "lucide-react";
import Link from "next/link";
import Logo from "@/components/Logo";
import { SITE, FOOTER_LINKS } from "@/lib/site";

const linkClass = "hover:text-purple-400 transition";

export default function Footer() {
  return (
    <footer className="bg-black/50 border-t border-white/10 py-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <Logo className="text-xl" />
          <p className="text-gray-400 mt-4">{SITE.tagline}</p>
        </div>

        <nav aria-label="Footer">
          <h4 className="font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-gray-400">
            {FOOTER_LINKS.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className={linkClass}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="min-w-0">
          <h4 className="font-semibold mb-4">Contact</h4>
          <ul className="space-y-2 text-gray-400">
            <li>
              <a href={`mailto:${SITE.email}`} className={`flex min-w-0 items-center gap-2 ${linkClass}`}>
                <Mail size={16} className="shrink-0" aria-hidden="true" />
                <span className="min-w-0 break-all">{SITE.email}</span>
              </a>
            </li>
            <li>
              <a href={`tel:+${SITE.phoneDigits}`} className={`flex min-w-0 items-center gap-2 ${linkClass}`}>
                <Phone size={16} className="shrink-0" aria-hidden="true" />
                <span>{SITE.phoneDisplay}</span>
              </a>
            </li>
          </ul>
        </div>

        <div className="min-w-0">
          <h4 className="font-semibold mb-4">Follow Us</h4>
          <a
            href={`https://instagram.com/${SITE.instagramHandle}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-gray-400 hover:text-purple-400 transition"
          >
            <Star size={20} aria-hidden="true" /> @{SITE.instagramHandle}
          </a>
        </div>
      </div>
      <div className="text-center text-gray-500 text-sm mt-8">
        © {new Date().getFullYear()} {SITE.name}. All rights reserved.
      </div>
    </footer>
  );
}
