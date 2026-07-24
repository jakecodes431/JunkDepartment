import Link from "next/link";
import Image from "next/image";
import { MapPin, Clock, Phone, Mail } from "lucide-react";
import { NAV_LINKS, SERVICES, SITE } from "@/lib/constants";
import { BookCTA } from "@/components/ui/BookCTA";

function FacebookIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.5-3.89 3.78-3.89 1.1 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.77l-.44 2.89h-2.33v6.99A10 10 0 0 0 22 12z" />
    </svg>
  );
}

function InstagramIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

const socialClass =
  "text-white/60 hover:text-jd-gold-light transition-colors inline-flex items-center justify-center w-11 h-11 rounded-full border border-white/15 hover:border-jd-gold";

export function Footer() {
  return (
    <footer className="wash-dark text-white/75 pt-14 sm:pt-20 pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 pb-12">
          {/* Col 1: Logo + blurb + social */}
          <div>
            <Image
              src="/logos/JUNKDEPT-WHITE.png"
              alt="Junk Dept."
              width={200}
              height={50}
              className="h-9 w-auto"
            />
            <p className="mt-5 text-white/60 text-sm leading-relaxed max-w-xs">
              Junk removal, cleanouts, and hauling for Fox Valley and the
              southwest Chicago suburbs. Licensed, insured, and family-run.
            </p>
            <div className="mt-6 flex items-center gap-2.5">
              <a
                href={SITE.social.facebook}
                aria-label="Facebook"
                className={socialClass}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FacebookIcon />
              </a>
              <a
                href={SITE.social.instagram}
                aria-label="Instagram"
                className={socialClass}
                target="_blank"
                rel="noopener noreferrer"
              >
                <InstagramIcon />
              </a>
              <a
                href={SITE.social.google}
                aria-label="Google Business Profile"
                className={socialClass}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MapPin size={18} />
              </a>
            </div>
          </div>

          {/* Col 2: Services */}
          <div>
            <h3 className="text-white font-display font-semibold text-base mb-4">
              Services
            </h3>
            <ul className="space-y-2.5">
              {SERVICES.map((s) => (
                <li key={s.name}>
                  <Link
                    href="/#services"
                    className="inline-block py-1.5 text-white/60 hover:text-jd-gold-light transition-colors text-sm"
                  >
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Company */}
          <div>
            <h3 className="text-white font-display font-semibold text-base mb-4">
              Company
            </h3>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="inline-block py-1.5 text-white/60 hover:text-jd-gold-light transition-colors text-sm"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact */}
          <div>
            <h3 className="text-white font-display font-semibold text-base mb-4">
              Contact
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={`tel:${SITE.phone.replace(/[^0-9+]/g, "")}`}
                  className="inline-flex items-center gap-2.5 text-white/75 hover:text-jd-gold-light transition-colors"
                >
                  <Phone size={15} className="text-jd-gold-light shrink-0" aria-hidden />
                  {SITE.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="inline-flex items-center gap-2.5 text-white/75 hover:text-jd-gold-light transition-colors break-all"
                >
                  <Mail size={15} className="text-jd-gold-light shrink-0" aria-hidden />
                  {SITE.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-white/60">
                <MapPin size={15} className="text-jd-gold-light shrink-0 mt-0.5" aria-hidden />
                <span>{SITE.serviceArea}</span>
              </li>
              <li className="flex items-start gap-2.5 text-white/60">
                <Clock size={15} className="text-jd-gold-light shrink-0 mt-0.5" aria-hidden />
                <span>
                  {SITE.hours.map((h) => (
                    <span key={h.day} className="block">
                      {h.day}: {h.time}
                    </span>
                  ))}
                </span>
              </li>
            </ul>
            <BookCTA className="mt-6 text-sm w-full">
              Get a Free Quote
            </BookCTA>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="gold-rule" aria-hidden />
        <div className="pt-6 flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="text-white/45 text-xs text-center">
            © {new Date().getFullYear()} {SITE.name} All rights reserved.
          </p>
          <p className="text-white/45 text-xs text-center">
            Built by{" "}
            <a
              href="https://serviceflowpro.co"
              target="_blank"
              rel="noopener noreferrer"
              className="text-jd-gold-light hover:underline"
            >
              ServiceFlowPro
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
