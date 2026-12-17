"use client";

import Image from "next/image";
import Link from "next/link";
import { BadgeCheck, Crown, KeyRound, LockKeyhole, Phone } from "lucide-react";
import { InterestButton } from "@/components/profiles/InterestButton";
import { useToast } from "@/components/ui/Toast";
import { usePlan } from "@/components/plans/usePlan";
import type { Profile } from "@/data/home";

/**
 * Profile photo + details. Name, clear photo and phone number are shown only
 * after the visitor spends one view from an active plan.
 */
export function ProfileView({ p, details }: { p: Profile; details: [string, string][] }) {
  const toast = useToast();
  const { plan, ready, unlock, left, isUnlocked } = usePlan();
  const open = isUnlocked(p.id);

  const tryUnlock = () => {
    if (unlock(p.id)) toast(`Profile unlocked. ${left === Infinity ? "Unlimited" : left - 1} views left on your ${plan?.name} plan.`);
    else toast("No views left on this plan — upgrade to see more profiles.");
  };

  return (
    <div className="mx-auto grid max-w-[1400px] items-stretch gap-5 md:grid-cols-[260px_1fr] lg:gap-6 xl:grid-cols-[300px_1fr] 2xl:grid-cols-[340px_1fr]">
      {/* Photo */}
      <div className="frame relative aspect-[4/3] md:aspect-auto md:h-full md:min-h-[340px]">
        <div className="relative h-full w-full overflow-hidden bg-brand-light">
          <Image
            src={p.image}
            alt={open ? p.name : ""}
            fill
            priority
            sizes="(min-width: 768px) 340px, 100vw"
            className={`object-cover transition duration-700 ${open ? "" : "scale-110 blur-[14px]"}`}
            style={{ objectPosition: p.position }}
          />
          {!open && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black/40 p-6 text-center text-white">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand text-white">
                <LockKeyhole className="h-5 w-5" />
              </span>
              <p className="text-[12px] font-semibold">Photo, name & number unlock with a plan</p>
            </div>
          )}
        </div>
      </div>

      {/* Info */}
      <div className="frame !p-5 md:!p-6 xl:!p-7">
        <div className="flex flex-wrap items-center gap-3">
          <h2 className="title-serif text-[24px] text-ink">
            {open ? p.name : <span className="select-none blur-[6px]" aria-label="Name hidden">Hidden Name</span>}
          </h2>
          <span className="font-num text-[14px] text-brand">{p.id}</span>
          <span className="inline-flex items-center gap-1 rounded-card bg-[#E8F6EF] px-2 py-0.5 text-[11px] font-bold text-[#1a8a5a]">
            <BadgeCheck className="h-3.5 w-3.5" /> Verified
          </span>
        </div>
        <p className="mt-0.5 text-[13px] text-muted">
          {p.age} yrs · {p.height} · {p.profession} · {p.location}
        </p>

        <h3 className="label-caps mt-4 !text-[10px] text-gold">About</h3>
        <p className="mt-1 text-[14px] leading-6 text-ink/85">{p.about}</p>

        <h3 className="label-caps mt-4 !text-[10px] text-gold">Basic Details</h3>
        <dl className="mt-1 grid gap-x-6 sm:grid-cols-2 xl:grid-cols-3">
          {details.map(([k, v]) => (
            <div key={k} className="flex justify-between gap-3 border-b border-line py-2 text-[13px]">
              <dt className="text-muted">{k}</dt>
              <dd className="text-right font-semibold text-ink">{v}</dd>
            </div>
          ))}
        </dl>

        {/* Unlock area */}
        <div className="mt-5">
          {!ready ? (
            <div className="h-10" />
          ) : open ? (
            <div className="grid gap-3 sm:grid-cols-2">
              <InterestButton id={p.id} className="label-caps h-10 !text-white" />
              <a
                href="tel:+919000000000"
                className="label-caps flex h-10 items-center justify-center gap-2 rounded-card border border-brand text-brand transition hover:bg-brand-light"
              >
                <Phone className="h-4 w-4" /> <span className="font-num normal-case tracking-normal">+91 90000 0XXXX</span>
              </a>
            </div>
          ) : plan && left > 0 ? (
            <div className="flex flex-wrap items-center gap-3">
              <button onClick={tryUnlock} className="label-caps flex h-10 items-center gap-2 rounded-card bg-brand px-6 text-white transition hover:bg-brand-dark">
                <KeyRound className="h-4 w-4" /> Unlock this profile
              </button>
              <span className="text-[13px] text-muted">
                Uses 1 view · {left === Infinity ? "unlimited" : <><span className="font-num text-brand">{left}</span> left</>} on {plan.name}
              </span>
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-3 rounded-card border border-brand/40 bg-brand-light px-4 py-3">
              <Crown className="h-5 w-5 text-gold" />
              <p className="flex-1 text-[13px] text-muted">
                {plan ? "You have used all views on your plan." : "Buy a plan to see the name, clear photos and phone number."} Plans from{" "}
                <span className="font-num text-ink">₹199</span> for 7 days.
              </p>
              <Link
                href={`/plans?from=/profiles/${p.id}`}
                className="label-caps flex h-10 items-center rounded-card bg-brand px-5 text-white transition hover:bg-brand-dark"
              >
                {plan ? "Upgrade plan" : "See plans"}
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
