"use client";

import Link from "next/link";
import { useState } from "react";
import { Check, CircleCheck } from "lucide-react";
import { OtpStep, inputCls } from "@/components/auth/OtpStep";
import { ButtonLink } from "@/components/ui/Section";
import { SelectField } from "@/components/ui/SelectField";
import { searchOptions } from "@/data/home";

const forWhom = ["Myself", "Son", "Daughter", "Brother", "Sister", "Relative / Friend"];
const tongues = ["Malayalam", "Tamil", "Telugu", "Kannada", "Hindi", "Marathi", "Gujarati", "Punjabi", "Bengali", "Other"];
const stepNames = ["Basic details", "Verify mobile", "Done"];

/** Three-step demo registration. Nothing is saved yet. */
export function RegisterForm() {
  const [step, setStep] = useState(0);
  const [d, setD] = useState({ for: "", gender: "", name: "", dob: "", religion: "", tongue: "" });
  const set = (k: keyof typeof d) => (v: string) => setD((s) => ({ ...s, [k]: v }));

  const pickFor = (v: string) => {
    const auto = v === "Son" || v === "Brother" ? "Male" : v === "Daughter" || v === "Sister" ? "Female" : d.gender;
    setD((s) => ({ ...s, for: v, gender: auto }));
  };

  const ready = d.for && d.gender && d.name.trim().length > 1 && d.dob && d.religion && d.tongue;
  const who = d.for === "Myself" || !d.for ? "your" : `your ${d.for.toLowerCase()}'s`;

  return (
    <>
      {/* Progress */}
      <ol className="mb-8 flex items-center">
        {stepNames.map((n, i) => (
          <li key={n} className="flex flex-1 items-center last:flex-none">
            <span className="flex items-center gap-2">
              <span
                className={`font-num flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-[13px] ${
                  i < step ? "border-gold bg-gold text-white" : i === step ? "border-brand text-brand" : "border-line text-muted"
                }`}
              >
                {i < step ? <Check className="h-4 w-4" /> : i + 1}
              </span>
              <span className={`hidden text-[12px] sm:block ${i === step ? "font-semibold text-ink" : "text-muted"}`}>{n}</span>
            </span>
            {i < stepNames.length - 1 && <span className={`mx-3 h-px flex-1 ${i < step ? "bg-gold" : "bg-line"}`} />}
          </li>
        ))}
      </ol>

      {step === 0 && (
        <form
          className="animate-fade-up space-y-5"
          onSubmit={(e) => {
            e.preventDefault();
            if (ready) setStep(1);
          }}
        >
          <div>
            <span className="label-caps text-muted">Creating profile for</span>
            <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {forWhom.map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => pickFor(v)}
                  aria-pressed={d.for === v}
                  className={`h-11 rounded-card border px-2 text-[13px] font-medium transition ${
                    d.for === v ? "border-brand bg-brand-light text-brand" : "border-line bg-panel text-ink/75 hover:border-brand"
                  }`}
                >
                  {v}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="label-caps text-muted">Gender</span>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {["Female", "Male"].map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => set("gender")(g)}
                  aria-pressed={d.gender === g}
                  className={`h-11 rounded-card border text-[13px] font-medium transition ${
                    d.gender === g ? "border-brand bg-brand-light text-brand" : "border-line bg-panel text-ink/75 hover:border-brand"
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block">
              <span className="label-caps text-muted">Full name</span>
              <input value={d.name} onChange={(e) => set("name")(e.target.value)} placeholder={`Enter ${who} name`} className={`${inputCls} mt-2`} />
            </label>
            <label className="block">
              <span className="label-caps text-muted">Date of birth</span>
              <input type="date" value={d.dob} onChange={(e) => set("dob")(e.target.value)} className={`${inputCls} font-num mt-2`} />
            </label>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <SelectField label="Religion" placeholder="Select" options={searchOptions.religion.filter((r) => r !== "No preference")} value={d.religion} onChange={set("religion")} className="rounded-card border border-line bg-panel" />
            <SelectField label="Mother tongue" placeholder="Select" options={tongues} value={d.tongue} onChange={set("tongue")} className="rounded-card border border-line bg-panel" />
          </div>

          <button
            type="submit"
            disabled={!ready}
            className="label-caps h-12 w-full rounded-card bg-brand text-white transition hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-40"
          >
            Continue
          </button>
          <p className="text-center text-[12px] text-muted">
            By continuing you agree to our <Link href="/terms" className="underline">Terms</Link> and{" "}
            <Link href="/privacy" className="underline">Privacy Policy</Link>.
          </p>
        </form>
      )}

      {step === 1 && (
        <div className="animate-fade-up">
          <OtpStep cta="Verify & create profile" onVerified={() => setStep(2)} />
          <button type="button" onClick={() => setStep(0)} className="mt-4 text-[13px] font-semibold text-muted hover:text-brand">
            ← Back to details
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="animate-fade-up text-center">
          <CircleCheck className="mx-auto h-12 w-12 text-gold" strokeWidth={1.4} />
          <p className="title-serif mt-4 text-[26px] text-ink">Welcome, {d.name.split(" ")[0]}</p>
          <p className="mx-auto mt-2 max-w-sm text-[14px] leading-6 text-muted">
            This is a demo — the profile is not saved yet. In the full version you would now add photos and partner preferences.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <ButtonLink href={`/profiles?type=${d.gender === "Male" ? "brides" : "grooms"}`}>See matches</ButtonLink>
            <ButtonLink href="/home" variant="outline">Home</ButtonLink>
          </div>
        </div>
      )}

      {step < 2 && (
        <p className="mt-8 border-t border-line pt-6 text-center text-[14px] text-muted">
          Already registered? <Link href="/login" className="font-semibold text-brand hover:underline">Login</Link>
        </p>
      )}
    </>
  );
}
