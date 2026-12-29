import Image from "next/image";
import Link from "next/link";
import { PHOTOS } from "@/lib/class-photos";
import styles from "./Hero.module.css";

function Sunrise() {
  return (
    <svg
      className={styles.sunrise}
      viewBox="-105 -59 210 68"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      aria-hidden="true"
    >
      {Array.from({ length: 19 }, (_, i) => {
        const radius = i % 2 ? 30 : i % 4 ? 45 : 52;
        return (
          <g key={i} transform={`rotate(${(i - 9) * 9.5})`}>
            <path d={`M0 -${i % 2 ? 24 : 22}V-${radius}`} />
            {i % 2 === 0 && <circle r=".95" cy={-radius - 4} fill="currentColor" />}
          </g>
        );
      })}
      <path
        fill="currentColor"
        d="M0 -20 Q1 -6 11 -5 Q1 -4 0 7 Q-1 -4 -11 -5 Q-1 -6 0 -20Z M67 -30 Q68 -21 75 -20 Q68 -19 67 -11 Q66 -19 59 -20 Q66 -21 67 -30Z M-71 -32 Q-70 -26 -65 -25 Q-70 -24 -71 -18 Q-72 -24 -77 -25 Q-72 -26 -71 -32Z"
      />
    </svg>
  );
}

const prints = [
  {
    href: "/first-loaf",
    src: "/images/class-1.jpg",
    alt: "A golden sourdough loaf with a wheat stalk scored into the crust",
    caption: "The first loaf",
  },
  { href: "/gallery", ...PHOTOS.mixing, caption: "In the kitchen" },
];

export default function Hero() {
  return (
    <section className={styles.cover}>
      <div className={styles.copy}>
        <Sunrise />
        <h1 className="font-serif">
          A new year of <em className="script">sourdough.</em>
        </h1>
        <p>
          Join me in Castro Valley, CA, for three hours of mixing, stretching and shaping your first
          loaf.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 lg:gap-7">
          <Link className="book-link" href="/classes">
            See class dates
          </Link>
          <a className="text-link" href="#learn">
            What you&rsquo;ll learn
          </a>
        </div>
      </div>
      <div className={styles.album}>
        {prints.map((photo) => (
          <Link href={photo.href} className={`print taped ${styles.photo}`} key={photo.src}>
            <span className={styles.frame}>
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 767px) 46vw, (max-width: 1780px) 24vw, 427px"
                loading="eager"
                className="object-cover"
              />
            </span>
            <span className={styles.caption}>{photo.caption}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
