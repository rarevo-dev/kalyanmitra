"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { BadgeCheck, HeartHandshake, Search, ShieldCheck } from "lucide-react";
import { SelectField } from "@/components/ui/SelectField";
import { FloralMark } from "@/components/ui/Section";
import { searchOptions } from "@/data/home";

export function HomeHero() {
  const router = useRouter();
  const [f, setF] = useState({ lookingFor: "", age: "", religion: "", location: "" });
  const set = (k: keyof typeof f) => (v: string) => setF((s) => ({ ...s, [k]: v }));

  const search = (e: React.FormEvent) => {
    e.preventDefault();
    const q = new URLSearchParams();
    const type = f.lookingFor === "Groom" ? "grooms" : f.lookingFor === "Bride" ? "brides" : "";
    if (type) q.set("type", type);
    if (f.age) q.set("age", f.age);
    if (f.religion) q.set("religion", f.religion);
    if (f.location) q.set("location", f.location);
    router.push(`/profiles${q.size ? `?${q}` : ""}`);
  };

  return (
    <section className="relative">
      <div className="relative h-[620px] overflow-hidden bg-brand-dark md:h-[640px] xl:h-[700px] 2xl:h-[780px]">
        <Image
          src="/images/hd/couple-forest.webp"
          alt="Indian bride in traditional bridal attire"
          fill
          priority
          sizes="100vw"
          quality={90}
          className="object-cover object-[68%_center]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/45 to-black/80" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-4 bottom-4 top-[88px] border border-white/25 md:inset-x-8 md:bottom-8 md:top-[136px]" />
        <div className="relative flex h-full flex-col items-center justify-center px-5 pb-24 pt-24 text-center text-white">
          <FloralMark className="animate-fade-up h-10 w-20 text-white/80" />
          <p className="animate-fade-up label-caps mt-4 text-white/80">Premium Indian Matrimony</p>
          <h1 className="animate-fade-up title-serif mt-4 max-w-4xl text-[40px] md:text-[64px] 2xl:text-[76px]">
            Where Forever <em className="font-normal normal-case italic">Begins</em>
          </h1>
          <p className="animate-fade-up mt-5 max-w-xl text-[14px] leading-7 text-white/85 md:text-[16px]">
            Verified profiles, families involved at every step and a team that cares — discover your life partner the graceful way.
          </p>
        </div>
      </div>

      {/* Search panel overlapping the bottom edge */}
      <div className="site-container relative z-10 -mt-28 md:-mt-24">
        <form
          onSubmit={search}
          className="frame mx-auto grid max-w-5xl 2xl:max-w-6xl grid-cols-1 gap-px !p-0 sm:grid-cols-2 lg:grid-cols-[repeat(4,1fr)_auto]"
        >
          <SelectField label="Looking for" placeholder="Bride / Groom" options={searchOptions.lookingFor} value={f.lookingFor} onChange={set("lookingFor")} className="border-b border-line lg:border-b-0 lg:border-r" />
          <SelectField label="Age" placeholder="Any age" options={searchOptions.age} value={f.age} onChange={set("age")} className="border-b border-line lg:border-b-0 lg:border-r" />
          <SelectField label="Religion" placeholder="Any religion" options={searchOptions.religion} value={f.religion} onChange={set("religion")} className="border-b border-line lg:border-b-0 lg:border-r" />
          <SelectField label="Location" placeholder="Anywhere" options={searchOptions.location} value={f.location} onChange={set("location")} className="border-b border-line sm:border-b-0" />
          <button
            type="submit"
            className="label-caps flex items-center justify-center gap-2 bg-brand px-8 py-4 text-white transition hover:bg-brand-dark sm:col-span-2 lg:col-span-1"
          >
            <Search className="h-4 w-4" /> Find Matches
          </button>
        </form>
        <ul className="mx-auto mt-6 flex max-w-5xl flex-wrap items-center justify-center gap-x-8 gap-y-3 text-[12px] text-muted">
          {[
            { Icon: BadgeCheck, text: "ID verified profiles" },
            { Icon: ShieldCheck, text: "Privacy protected" },
            { Icon: HeartHandshake, text: <><span className="font-num text-brand">18,000+</span> happy couples</> },
          ].map(({ Icon, text }, i) => (
            <li key={i} className="flex items-center gap-2">
              <Icon className="h-4 w-4 text-gold" strokeWidth={1.6} /> {text}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
