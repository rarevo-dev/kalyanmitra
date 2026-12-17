"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";

const slides = [
  {
    image: "/images/hd/hero-couple-lights.webp",
    position: "50% 40%",
    title: <>Two Hearts <span className="amp text-gold">&amp;</span> One Forever</>,
    line: "Verified Indian matrimony — trusted by families since 2012",
  },
  {
    image: "/images/hero-bride.webp",
    position: "68% 40%",
    title: <>Where Love <span className="amp text-gold">&amp;</span> Family Meet</>,
    line: "Parents and partners, together at every step",
  },
  {
    image: "/images/hd/banner-mandap.webp",
    position: "50% 50%",
    title: <>Your Story <span className="amp text-gold">&amp;</span> Ours Begin</>,
    line: "18,000+ couples found each other here",
  },
];

/** Full-screen welcome: cross-fading photo slides, big slab title, dots — like the reference. */
export function WelcomeSlider() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setI((n) => (n + 1) % slides.length), 6500);
    return () => clearTimeout(t);
  }, [i]);

  return (
    <section className="relative h-[100svh] min-h-[560px] overflow-hidden bg-black">
      {slides.map((s, n) => (
        <div
          key={s.image}
          aria-hidden={n !== i}
          className={`absolute inset-0 transition-opacity duration-[1400ms] ${n === i ? "opacity-100" : "opacity-0"}`}
        >
          <div key={n === i ? `on-${i}` : "off"} className={`absolute inset-0 ${n === i ? "kenburns" : ""}`}>
            <Image src={s.image} alt="" fill priority={n === 0} sizes="100vw" quality={85} className="object-cover" style={{ objectPosition: s.position }} />
          </div>
        </div>
      ))}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.35),rgba(0,0,0,0.78))]" />

      <div className="relative flex h-full flex-col items-center justify-center px-5 text-center">
        <p key={`k-${i}`} className="animate-fade-up label-caps text-white/80">Welcome to KalyanMithra</p>
        <h1 key={`t-${i}`} className="animate-fade-up title-serif mt-5 max-w-6xl text-[44px] text-white sm:text-[64px] lg:text-[92px] 2xl:text-[110px]">
          {slides[i].title}
        </h1>
        <p key={`l-${i}`} className="animate-fade-up mt-5 font-display text-[18px] font-semibold text-white/90 sm:text-[24px] lg:text-[30px]">
          {slides[i].line}
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link href="/home" className="label-caps flex h-12 items-center rounded-card bg-brand px-8 text-white transition hover:bg-brand-dark">
            Enter the site
          </Link>
          <Link href="/register" className="label-caps flex h-12 items-center rounded-card border border-white/70 px-8 text-white backdrop-blur-sm transition hover:bg-white hover:text-black">
            Register free
          </Link>
        </div>
      </div>

      {/* Dots */}
      <div className="absolute inset-x-0 bottom-10 flex justify-center gap-3">
        {slides.map((s, n) => (
          <button
            key={s.image}
            onClick={() => setI(n)}
            aria-label={`Show slide ${n + 1}`}
            aria-current={n === i}
            className={`h-2.5 rounded-full transition-all ${n === i ? "w-8 bg-white" : "w-2.5 bg-white/40 hover:bg-white/70"}`}
          />
        ))}
      </div>
      <Link href="/home" aria-label="Scroll to the site" className="absolute bottom-3 left-1/2 -translate-x-1/2 text-white/60 hover:text-white">
        <ChevronDown className="h-5 w-5 animate-bounce" />
      </Link>
    </section>
  );
}
