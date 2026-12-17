"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Check, Crown, X } from "lucide-react";
import { useToast } from "@/components/ui/Toast";
import { plans, type PlanId } from "@/data/home";
import { usePlan } from "@/components/plans/usePlan";

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

/** Plan cards + demo checkout (no payment is taken in this demo). */
export function PlanCards({ returnTo }: { returnTo?: string }) {
  const router = useRouter();
  const toast = useToast();
  const { plan, activate, left, cancel } = usePlan();
  const [picked, setPicked] = useState<PlanId | null>(null);
  const chosen = plans.find((p) => p.id === picked);

  return (
    <>
      {plan && (
        <div className="frame mx-auto mb-10 flex max-w-3xl flex-wrap items-center justify-between gap-4 !px-6 !py-5">
          <p className="flex items-center gap-3 text-[14px] text-muted">
            <Crown className="h-5 w-5 text-gold" />
            <span>
              Active: <strong className="text-ink">{plan.name}</strong> ·{" "}
              {left === Infinity ? "unlimited views" : <><span className="font-num text-brand">{left}</span> profile views left</>} · until{" "}
              <span className="font-num">{new Date(plan.expires).toLocaleDateString("en-IN")}</span>
            </span>
          </p>
          <button onClick={cancel} className="text-[12px] font-semibold text-muted underline hover:text-brand">
            Remove demo plan
          </button>
        </div>
      )}

      <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
        {plans.map((p) => {
          const featured = "featured" in p && p.featured;
          const current = plan?.id === p.id;
          return (
            <div
              key={p.id}
              className={`frame relative flex flex-col !p-8 ${featured ? "!border-brand md:-translate-y-4" : ""}`}
            >
              {featured && (
                <span className="label-caps absolute -top-3 left-1/2 -translate-x-1/2 rounded-card bg-brand px-3 py-1 text-[10px] text-white">
                  Most popular
                </span>
              )}
              <p className="label-caps text-gold">{p.label}</p>
              <h3 className="title-serif mt-2 text-[30px] text-ink">{p.name}</h3>
              <p className="mt-4 flex items-baseline gap-1">
                <span className="font-num text-[40px] text-brand">{inr(p.price)}</span>
                <span className="text-[13px] text-muted">/ {p.label}</span>
              </p>
              <p className="mt-1 text-[13px] text-muted">
                {p.views ? <><span className="font-num text-ink">{p.views}</span> full profiles</> : "Unlimited profiles"} ·{" "}
                <span className="font-num">{inr(Math.round(p.price / p.days))}</span>/day
              </p>
              <ul className="mt-6 flex-1 space-y-3 text-[14px] text-ink/85">
                {p.perks.map((f) => (
                  <li key={f} className="flex gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" /> {f}
                  </li>
                ))}
              </ul>
              <button
                onClick={() => setPicked(p.id)}
                disabled={current}
                className={`label-caps mt-8 h-12 rounded-card transition disabled:cursor-default disabled:opacity-60 ${
                  featured ? "bg-brand text-white hover:bg-brand-dark" : "border border-brand text-brand hover:bg-brand hover:text-white"
                }`}
              >
                {current ? "Your current plan" : `Choose ${p.name}`}
              </button>
            </div>
          );
        })}
      </div>

      {chosen && (
        <div className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center" role="dialog" aria-modal="true" aria-label="Confirm plan">
          <button aria-label="Close" className="absolute inset-0 bg-black/70" onClick={() => setPicked(null)} />
          <div className="frame animate-fade-up relative w-full max-w-md !p-7">
            <button onClick={() => setPicked(null)} aria-label="Close" className="absolute right-4 top-4 text-muted hover:text-ink">
              <X className="h-5 w-5" />
            </button>
            <p className="label-caps text-gold">Checkout</p>
            <h3 className="title-serif mt-2 text-[26px] text-ink">{chosen.name} · {chosen.label}</h3>
            <div className="mt-5 space-y-2 border-y border-line py-4 text-[14px]">
              <p className="flex justify-between"><span className="text-muted">Profiles you can view</span><span className="font-num">{chosen.views || "Unlimited"}</span></p>
              <p className="flex justify-between"><span className="text-muted">Valid for</span><span className="font-num">{chosen.days} days</span></p>
              <p className="flex justify-between text-[16px]"><span>Total</span><span className="font-num text-brand">{inr(chosen.price)}</span></p>
            </div>
            <p className="mt-4 rounded-card bg-brand-light px-3 py-2 text-[12px] text-muted">
              Demo mode: no payment is taken. Real payments (UPI / cards) come with the backend.
            </p>
            <button
              onClick={() => {
                activate(chosen.id);
                setPicked(null);
                toast(`${chosen.name} plan active — you can now unlock ${chosen.views || "unlimited"} profiles.`);
                if (returnTo) router.push(returnTo);
              }}
              className="label-caps mt-5 h-12 w-full rounded-card bg-brand text-white transition hover:bg-brand-dark"
            >
              Activate demo plan
            </button>
          </div>
        </div>
      )}
    </>
  );
}
