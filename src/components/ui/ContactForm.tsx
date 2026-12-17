"use client";

import { useState } from "react";
import { useToast } from "@/components/ui/Toast";

const field =
  "w-full rounded-card border border-line bg-canvas px-4 py-3 text-[14px] text-ink outline-none transition placeholder:text-muted/70 focus:border-gold focus:bg-panel";

/** Demo form: nothing is sent anywhere yet — it only confirms on screen. */
export function ContactForm() {
  const toast = useToast();
  const [done, setDone] = useState(false);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setDone(true);
        (e.target as HTMLFormElement).reset();
        toast("Thank you! This is a demo — messages will be delivered once the backend is ready.");
      }}
      className="frame grid gap-5 !p-6 sm:grid-cols-2 md:!p-10"
    >
      <label className="block">
        <span className="label-caps text-muted">Your name</span>
        <input required name="name" className={`${field} mt-2`} placeholder="Full name" />
      </label>
      <label className="block">
        <span className="label-caps text-muted">Phone</span>
        <input required name="phone" type="tel" className={`${field} mt-2`} placeholder="+91" />
      </label>
      <label className="block sm:col-span-2">
        <span className="label-caps text-muted">Email</span>
        <input name="email" type="email" className={`${field} mt-2`} placeholder="you@example.com" />
      </label>
      <label className="block sm:col-span-2">
        <span className="label-caps text-muted">I am interested in</span>
        <select name="topic" className={`${field} mt-2`} defaultValue="Membership">
          <option>Membership</option>
          <option>KalyanMithra Assist</option>
          <option>Sharing our success story</option>
          <option>Something else</option>
        </select>
      </label>
      <label className="block sm:col-span-2">
        <span className="label-caps text-muted">Message</span>
        <textarea name="message" rows={5} className={`${field} mt-2 resize-none`} placeholder="How can we help?" />
      </label>
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button type="submit" className="label-caps rounded-card bg-brand px-8 py-3.5 text-white transition hover:bg-brand-dark">
          Send message
        </button>
        {done && <span className="text-[13px] text-brand">Thank you — we will be in touch.</span>}
      </div>
    </form>
  );
}
