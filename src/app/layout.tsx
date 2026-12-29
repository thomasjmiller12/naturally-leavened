import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans, Caveat, Italianno } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HolidaySnow from "@/components/seasonal/HolidaySnow";
import { HOLIDAY_OFFER_ENABLED } from "@/lib/holiday";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  weight: "500",
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
});

const script = Italianno({
  variable: "--font-script",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

const handwriting = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: "Naturally Leavened | Sourdough classes in Castro Valley",
  description:
    "Learn sourdough with Haylee in a small, hands-on class in Castro Valley, CA. Take home a live starter and a loaf to bake in your own kitchen.",
  keywords: [
    "sourdough",
    "bread",
    "baking class",
    "naturally leavened",
    "artisan bread",
    "sourdough starter",
  ],
  openGraph: {
    title: "Naturally Leavened | Artisan Sourdough by Haylee",
    description: "Handcrafted sourdough bread and baking classes. Sourdough made simple.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${cormorant.variable} ${script.variable} ${dmSans.variable} ${handwriting.variable}`}
    >
      <body
        className={`bg-cream text-charcoal font-sans antialiased ${HOLIDAY_OFFER_ENABLED ? "holiday-season" : ""}`}
      >
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
        {HOLIDAY_OFFER_ENABLED && <HolidaySnow />}
        <Analytics />
      </body>
    </html>
  );
}
