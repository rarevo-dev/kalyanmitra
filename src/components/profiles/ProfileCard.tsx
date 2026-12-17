"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { BadgeCheck, Briefcase, GraduationCap, Heart, LockKeyhole, MapPin } from "lucide-react";
import { useToast } from "@/components/ui/Toast";
import type { Profile } from "@/data/home";
import { usePlan } from "@/components/plans/usePlan";

export function ProfileCard({ p }: { p: Profile }) {
  const toast = useToast();
  const [sent, setSent] = useState(false);
  const { isUnlocked } = usePlan();
  const open = isUnlocked(p.id);

  return (
    <article className="group animate-fade-up overflow-hidden rounded-card frame !p-0 transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(0,0,0,0.5)]">
      <div className="relative aspect-square overflow-hidden bg-sand">
        <Image
          src={p.image}
          alt=""
          fill
          sizes="(min-width: 1024px) 200px, 50vw"
          quality={open ? 75 : 40}
          className={`object-cover transition duration-500 ${open ? "group-hover:scale-105" : "scale-110 blur-[10px]"}`}
          style={{ objectPosition: p.position }}
        />
        {!open && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-black/35 text-white">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand text-white">
              <LockKeyhole className="h-5 w-5" />
            </span>
            <Link href={`/profiles/${p.id}`} className="rounded-card bg-black/60 px-3 py-1 text-xs font-semibold text-white backdrop-blur hover:bg-black/80">
              Unlock with a plan
            </Link>
          </div>
        )}
        <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-card bg-panel px-2 py-1 text-[11px] font-bold text-[#1a8a5a]">
          <BadgeCheck className="h-3.5 w-3.5" /> Verified
        </span>
      </div>
      <div className="p-4">
        <div className="flex items-baseline justify-between">
          <h3 className="min-w-0 truncate">{open ? <span className="font-display text-[17px] font-bold text-ink">{p.name}</span> : <span className="font-num text-[16px] text-ink">{p.id}</span>}</h3>
          <span className="text-xs text-muted">
            {p.age} yrs · {p.height}
          </span>
        </div>
        <p className="mt-0.5 text-xs text-muted">{p.community}</p>
        <ul className="mt-3 space-y-1.5 text-[13px] text-ink/80">
          <li className="flex items-center gap-2">
            <GraduationCap className="h-3.5 w-3.5 shrink-0 text-brand" /> {p.education}
          </li>
          <li className="flex items-center gap-2">
            <Briefcase className="h-3.5 w-3.5 shrink-0 text-brand" /> {p.profession}
          </li>
          <li className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-brand" /> {p.location}
          </li>
        </ul>
        <div className="mt-4 grid grid-cols-2 gap-2">
          <Link
            href={`/profiles/${p.id}`}
            className="flex h-10 items-center justify-center whitespace-nowrap rounded-card border border-brand px-2 text-[10.5px] font-semibold uppercase tracking-[0.05em] text-brand transition hover:bg-brand-light"
          >
            View Profile
          </Link>
          <button
            onClick={() => {
              setSent(true);
              toast(`Interest saved for ${p.id}. Log in or register to send it.`);
            }}
            className={`flex h-10 items-center justify-center gap-1.5 whitespace-nowrap rounded-card px-2 text-[10.5px] font-semibold uppercase tracking-[0.05em] transition ${
              sent ? "bg-gold text-white" : "bg-brand text-white hover:bg-brand-dark"
            }`}
          >
            <Heart className={`h-3.5 w-3.5 shrink-0 ${sent ? "fill-current" : ""}`} />
            {sent ? "Interested" : "Send Interest"}
          </button>
        </div>
      </div>
    </article>
  );
}
