import Link from "next/link";
import { navLinks } from "@/lib/navigation";
import { WinterSprig } from "@/components/seasonal/Holiday";
import { HOLIDAY_OFFER_ENABLED } from "@/lib/holiday";
import { CHRISTMAS_BAKERY_ENABLED } from "@/lib/christmas";
import { HAYLEE_PHONE_LABEL, HAYLEE_SMS_HREF } from "@/lib/contact";

export default function Footer() {
  return (
    <footer className="bg-brown-deep text-cream/80">
      {/* Decorative top border */}
      <div className="h-px bg-gradient-to-r from-transparent via-golden/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            {HOLIDAY_OFFER_ENABLED && (
              <div className="holiday-footer-note">
                <WinterSprig />
                <span>Warm ovens. Full hearts.</span>
              </div>
            )}
            <h3 className="font-serif text-2xl text-cream mb-4">
              Naturally <span className="italic text-golden">Leavened</span>
            </h3>
            <p className="text-sm leading-relaxed text-cream/80 max-w-xs">
              Small-group sourdough classes with Haylee in Castro Valley, CA.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-semibold text-golden mb-5">Explore</h4>
            <nav className="grid grid-cols-2 gap-3 md:flex md:flex-col">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-cream/80 hover:text-golden transition-colors duration-300"
                >
                  {link.label}
                </Link>
              ))}
              {CHRISTMAS_BAKERY_ENABLED && (
                <Link
                  href="/christmas"
                  className="hidden lg:block text-sm text-cream/80 hover:text-golden transition-colors duration-300"
                >
                  Our little Christmas bakery
                </Link>
              )}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-golden mb-5">Get in touch</h4>
            <Link
              href="/classes#private-groups"
              className="block w-fit text-sm text-cream/80 hover:text-golden mb-5"
            >
              Ask about a private class
            </Link>
            <a
              href={HAYLEE_SMS_HREF}
              className="inline-flex items-center text-sm text-cream/80 hover:text-golden"
            >
              Text {HAYLEE_PHONE_LABEL}
            </a>
            <div className="mt-6 flex items-center gap-3">
              <a
                href="https://www.instagram.com/naturally_leavened/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Naturally Leavened on Instagram"
                className="w-9 h-9 rounded-full border border-cream/15 text-cream/80 hover:text-golden hover:border-golden/40 transition-colors duration-300 flex items-center justify-center"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <rect
                    x={3}
                    y={3}
                    width={18}
                    height={18}
                    rx={5}
                    strokeWidth={1.5}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx={12} cy={12} r={4} strokeWidth={1.5} />
                  <circle cx={17.5} cy={6.5} r={1} fill="currentColor" stroke="none" />
                </svg>
              </a>
              <span className="text-xs text-cream/70">@naturally_leavened</span>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-cream/10">
          <p className="text-xs text-cream/70">
            &copy; {new Date().getFullYear()}{" "}Naturally Leavened
          </p>
        </div>
      </div>
    </footer>
  );
}
