"use client";

import { useCallback, useEffect, useState } from "react";
import { plans, type PlanId } from "@/data/home";

/**
 * Demo membership, stored in this browser only (no backend, no real payment yet).
 * A plan has a number of profile views (0 = unlimited) and an expiry date.
 */
export type ActivePlan = {
  id: PlanId;
  name: string;
  views: number; // total allowed, 0 = unlimited
  unlocked: string[]; // profile ids already opened
  expires: number; // ms timestamp
};

const KEY = "km-noir-plan";
const EVENT = "km-plan-change";

function read(): ActivePlan | null {
  if (typeof window === "undefined") return null;
  try {
    const p = JSON.parse(localStorage.getItem(KEY) ?? "null") as ActivePlan | null;
    if (!p || p.expires < Date.now()) return null;
    return p;
  } catch {
    return null;
  }
}

function write(p: ActivePlan | null) {
  if (p) localStorage.setItem(KEY, JSON.stringify(p));
  else localStorage.removeItem(KEY);
  window.dispatchEvent(new Event(EVENT));
}

export function usePlan() {
  const [plan, setPlan] = useState<ActivePlan | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const sync = () => setPlan(read());
    sync();
    setReady(true);
    window.addEventListener(EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const activate = useCallback((id: PlanId) => {
    const def = plans.find((p) => p.id === id)!;
    write({ id, name: def.name, views: def.views, unlocked: [], expires: Date.now() + def.days * 86400000 });
  }, []);

  const unlock = useCallback((profileId: string) => {
    const p = read();
    if (!p) return false;
    if (p.unlocked.includes(profileId)) return true;
    if (p.views && p.unlocked.length >= p.views) return false;
    write({ ...p, unlocked: [...p.unlocked, profileId] });
    return true;
  }, []);

  const cancel = useCallback(() => write(null), []);

  const left = plan ? (plan.views ? Math.max(plan.views - plan.unlocked.length, 0) : Infinity) : 0;
  const isUnlocked = (id: string) => !!plan?.unlocked.includes(id);

  return { plan, ready, activate, unlock, cancel, left, isUnlocked };
}
