"use client";

import Link from "next/link";
import { useState } from "react";
import { CircleCheck } from "lucide-react";
import { OtpStep } from "@/components/auth/OtpStep";
import { ButtonLink } from "@/components/ui/Section";

export function LoginForm() {
  const [done, setDone] = useState(false);

  if (done) {
    return (
      <div className="animate-fade-up text-center">
        <CircleCheck className="mx-auto h-12 w-12 text-gold" strokeWidth={1.4} />
        <p className="title-serif mt-4 text-[24px] text-ink">Welcome back</p>
        <p className="mt-2 text-[14px] text-muted">This is a demo login — real accounts arrive with the backend.</p>
        <ButtonLink href="/profiles" className="mt-7">Browse profiles</ButtonLink>
      </div>
    );
  }

  return (
    <>
      <OtpStep cta="Login" onVerified={() => setDone(true)} />
      <p className="mt-8 border-t border-line pt-6 text-center text-[14px] text-muted">
        New to KalyanMithra?{" "}
        <Link href="/register" className="font-semibold text-brand hover:underline">Register free</Link>
      </p>
    </>
  );
}
