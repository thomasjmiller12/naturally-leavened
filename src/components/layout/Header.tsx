"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { navLinks } from "@/lib/navigation";
import { HolidayStrip, WinterSprig } from "@/components/seasonal/Holiday";
import { HOLIDAY_OFFER_ENABLED } from "@/lib/holiday";

const INSTAGRAM_URL = "https://www.instagram.com/naturally_leavened/";

const InstagramIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg
    className={className}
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
);

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const menu = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 64rem)");
    const closeMenu = () => menu.current?.close();
    desktop.addEventListener("change", closeMenu);
    return () => desktop.removeEventListener("change", closeMenu);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors border-b border-golden/35 ${
          scrolled
            ? "bg-cream/95 backdrop-blur-md shadow-[0_1px_0_rgba(212,163,115,0.2)]"
            : "bg-cream"
        }`}
      >
        <HolidayStrip />
        <nav
          className={`w-[var(--sheet)] mx-auto flex items-center justify-between motion-safe:transition-[height] ${scrolled ? "h-16" : "h-[var(--masthead)]"}`}
        >
          {/* Logo / Brand */}
          <Link href="/" className="flex items-center gap-2.5 font-serif text-[clamp(22px,2vw,33px)] leading-none tracking-[-0.035em] whitespace-nowrap text-brown-dark">
            <div className="relative size-9 sm:size-11 rounded-full overflow-hidden mix-blend-multiply sepia">
              <Image
                src="/images/logo.jpg"
                alt=""
                fill
                className="object-cover"
                sizes="40px"
                loading="eager"
              />
            </div>
            <span>Naturally <em>Leavened</em></span>
            {HOLIDAY_OFFER_ENABLED && <WinterSprig className="holiday-brand-sprig" />}
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-[clamp(18px,2.2vw,42px)]">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={pathname === link.href ? "page" : undefined}
                className="text-sm font-medium text-brown-medium hover:text-olive hover:underline underline-offset-8 decoration-golden aria-[current=page]:underline"
              >
                {link.label}
              </Link>
            ))}
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Naturally Leavened on Instagram"
              className="text-brown-light hover:text-golden-dark transition-colors duration-300"
            >
              <InstagramIcon />
            </a>
          </div>

          <button
            type="button"
            onClick={() => menu.current?.showModal()}
            className="lg:hidden grid place-items-center w-10 h-10 text-brown-dark"
            aria-label="Open menu"
            aria-haspopup="dialog"
          >
            <svg
              aria-hidden="true"
              width="24"
              height="24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M0 6h24M4 12h20M2 18h22" />
            </svg>
          </button>
        </nav>
      </header>

      <dialog
        ref={menu}
        aria-label="Site navigation"
        className="inset-0 h-dvh w-full max-h-none max-w-none bg-cream text-brown-dark bg-[image:var(--paper-art)] bg-[length:auto_120%] bg-center"
      >
        <button
          type="button"
          onClick={() => menu.current?.close()}
          className="absolute top-5 right-6 grid place-items-center w-10 h-10"
          aria-label="Close menu"
        >
          <svg
            aria-hidden="true"
            width="24"
            height="24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M3 3l18 18M21 3L3 21" />
          </svg>
        </button>
        <nav className="flex flex-col items-center justify-center min-h-full py-20 gap-5">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => menu.current?.close()}
              aria-current={pathname === link.href ? "page" : undefined}
              className="text-3xl font-serif underline-offset-8 decoration-golden aria-[current=page]:underline"
            >
              {link.label}
            </Link>
          ))}
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Naturally Leavened on Instagram"
            onClick={() => menu.current?.close()}
            className="mt-2"
          >
            <InstagramIcon className="w-7 h-7" />
          </a>
        </nav>
      </dialog>
    </>
  );
}
