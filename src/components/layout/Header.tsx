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
        className={`fixed top-0 left-0 right-0 z-50 transition-colors ${
          scrolled
            ? "bg-cream/95 backdrop-blur-md shadow-[0_1px_0_rgba(212,163,115,0.2)]"
            : HOLIDAY_OFFER_ENABLED
              ? "bg-cream/95"
              : "bg-transparent"
        }`}
      >
        <HolidayStrip />
        <nav
          className={`max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between motion-safe:transition-[padding] ${scrolled ? "py-3" : "py-5"}`}
        >
          {/* Logo / Brand */}
          <Link href="/" className="relative flex items-center gap-3">
            <div className="relative w-10 h-10 rounded-full overflow-hidden">
              <Image
                src="/images/logo.jpg"
                alt=""
                fill
                className="object-cover"
                sizes="40px"
                loading="eager"
              />
            </div>
            <div>
              <span className="font-serif text-lg sm:text-xl tracking-wide text-brown-dark">
                Naturally{" "}
              </span>
              <span className="font-serif text-lg sm:text-xl italic text-brown-medium">
                Leavened
              </span>
            </div>
            {HOLIDAY_OFFER_ENABLED && <WinterSprig className="holiday-brand-sprig" />}
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-6 xl:gap-9">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={pathname === link.href ? "page" : undefined}
                className="text-[15px] font-medium text-brown-medium hover:text-olive hover:underline underline-offset-8 decoration-golden aria-[current=page]:underline"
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
        className="inset-0 h-dvh w-full max-h-none max-w-none bg-cream text-brown-dark"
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
