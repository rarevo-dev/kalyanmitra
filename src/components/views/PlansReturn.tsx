"use client";
import { useSearchParams } from "next/navigation";
import { PlanCards } from "@/components/plans/PlanCards";

export function PlansWithReturn() {
  const from = useSearchParams().get("from");
  const returnTo = from && from.startsWith("/profiles/") ? from : undefined;
  return <PlanCards returnTo={returnTo} />;
}
