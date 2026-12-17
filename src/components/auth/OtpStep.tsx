"use client";

import { useEffect, useRef, useState } from "react";
import { MessageCircle, Smartphone } from "lucide-react";

export const inputCls =
  "w-full rounded-card border border-line bg-canvas px-4 py-3 text-[14px] text-ink outline-none transition placeholder:text-muted/70 focus:border-gold focus:bg-panel";

/**
 * Mobile number → 6-digit code. Demo only: nothing is sent; any 6 digits verify.
 * The real WhatsApp / SMS OTP is wired in the backend phase.
 */
export function OtpStep({ cta = "Continue", onVerified }: { cta?: string; onVerified: (phone: string) => void }) {
  const [phone, setPhone] = useState("");
  const [channel, setChannel] = useState<"whatsapp" | "sms">("whatsapp");
  const [sent, setSent] = useState(false);
  const [code, setCode] = useState(["", "", "", "", "", ""]);
  const [timer, setTimer] = useState(0);
  const boxes = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (!timer) return;
    const t = setTimeout(() => setTimer((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [timer]);

  const valid = /^[6-9]\d{9}$/.test(phone);
  const full = code.every((c) => c);

  const send = () => {
    setSent(true);
    setTimer(30);
    setCode(["", "", "", "", "", ""]);
    setTimeout(() => boxes.current[0]?.focus(), 50);
  };

  const type = (i: number, v: string) => {
    const digits = v.replace(/\D/g, "");
    if (digits.length > 1) {
      const next = digits.slice(0, 6).split("");
      setCode((c) => c.map((_, j) => next[j] ?? ""));
      boxes.current[Math.min(next.length, 5)]?.focus();
      return;
    }
    setCode((c) => c.map((x, j) => (j === i ? digits : x)));
    if (digits && i < 5) boxes.current[i + 1]?.focus();
  };

  if (!sent) {
    return (
      <div className="space-y-5">
        <label className="block">
          <span className="label-caps text-muted">Mobile number</span>
          <div className="mt-2 flex">
            <span className="font-num flex items-center rounded-l-[2px] border border-r-0 border-line bg-sand px-3 text-[14px] text-ink">+91</span>
            <input
              inputMode="numeric"
              autoComplete="tel-national"
              maxLength={10}
              value={phone}
              onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
              placeholder="10-digit mobile number"
              className={`${inputCls} font-num rounded-l-none`}
            />
          </div>
        </label>
        <div>
          <span className="label-caps text-muted">Send code by</span>
          <div className="mt-2 grid grid-cols-2 gap-3">
            {[
              { key: "whatsapp" as const, label: "WhatsApp", Icon: MessageCircle },
              { key: "sms" as const, label: "SMS", Icon: Smartphone },
            ].map(({ key, label, Icon }) => (
              <button
                key={key}
                type="button"
                onClick={() => setChannel(key)}
                aria-pressed={channel === key}
                className={`flex h-12 items-center justify-center gap-2 rounded-card border text-[13px] font-semibold transition ${
                  channel === key ? "border-brand bg-brand-light text-brand" : "border-line bg-panel text-ink/70 hover:border-brand"
                }`}
              >
                <Icon className="h-4 w-4" /> {label}
              </button>
            ))}
          </div>
        </div>
        <button
          type="button"
          disabled={!valid}
          onClick={send}
          className="label-caps h-12 w-full rounded-card bg-brand text-white transition hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-40"
        >
          Send OTP
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <p className="text-[14px] text-muted">
        Enter the 6-digit code sent by {channel === "whatsapp" ? "WhatsApp" : "SMS"} to{" "}
        <span className="font-num text-ink">+91 {phone}</span>{" "}
        <button type="button" onClick={() => setSent(false)} className="font-semibold text-brand hover:underline">Change</button>
      </p>
      <div className="flex justify-between gap-2">
        {code.map((c, i) => (
          <input
            key={i}
            ref={(el) => {
              boxes.current[i] = el;
            }}
            aria-label={`Digit ${i + 1}`}
            inputMode="numeric"
            autoComplete={i === 0 ? "one-time-code" : "off"}
            value={c}
            onChange={(e) => type(i, e.target.value)}
            onKeyDown={(e) => e.key === "Backspace" && !c && i > 0 && boxes.current[i - 1]?.focus()}
            className="font-num h-12 w-full max-w-12 rounded-card border border-line bg-canvas text-center text-[18px] text-ink outline-none focus:border-gold focus:bg-panel"
          />
        ))}
      </div>
      <p className="rounded-card bg-sand px-3 py-2 text-[12px] text-muted">Demo mode: no code is sent. Type any 6 digits.</p>
      <button
        type="button"
        disabled={!full}
        onClick={() => onVerified(phone)}
        className="label-caps h-12 w-full rounded-card bg-brand text-white transition hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-40"
      >
        {cta}
      </button>
      <p className="text-center text-[13px] text-muted">
        {timer ? (
          <>Resend code in <span className="font-num">{timer}</span>s</>
        ) : (
          <button type="button" onClick={send} className="font-semibold text-brand hover:underline">Resend code</button>
        )}
      </p>
    </div>
  );
}
