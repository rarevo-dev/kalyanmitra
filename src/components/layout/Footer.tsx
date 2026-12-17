import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Logo, socialLinks } from "@/components/ui/Brand";
import { FloralMark } from "@/components/ui/Section";
import { footerColumns } from "@/data/home";

export function Footer() {
  return (
    <footer className="bg-night text-white/70">
      <div className="site-container py-14 md:py-16">
        <div className="flex flex-col items-center text-center">
          <Logo light />
          <p className="mt-4 max-w-md text-[13px] leading-6">
            A premium, privacy-first matrimonial service bringing Indian families together with verified profiles and personal care.
          </p>
          <div className="mt-5 flex gap-3">
            {socialLinks.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 transition hover:border-gold hover:text-gold"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <FloralMark className="mx-auto mt-10 h-8 w-16 text-gold/60" />

        <div className="mt-8 grid gap-8 border-t border-white/10 pt-10 sm:grid-cols-2 lg:grid-cols-5">
          {footerColumns.map((col) => (
            <div key={col.title}>
              <p className="label-caps text-gold">{col.title}</p>
              <ul className="mt-4 space-y-2.5 text-[13px]">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="transition hover:text-white">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <p className="label-caps text-gold">Reach Us</p>
            <ul className="mt-4 space-y-2.5 text-[13px]">
              <li className="flex gap-2"><Phone className="mt-0.5 h-3.5 w-3.5 shrink-0" /> +91 90000 00000</li>
              <li className="flex gap-2"><Mail className="mt-0.5 h-3.5 w-3.5 shrink-0" /> hello@kalyanmithra.example</li>
              <li className="flex gap-2"><MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" /> MG Road, Kochi, Kerala</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="site-container flex flex-col items-center justify-between gap-2 py-5 text-[12px] text-white/50 sm:flex-row">
          <span>© 2026 KalyanMithra. All rights reserved.</span>
          <span>Made with care in India</span>
        </div>
      </div>
    </footer>
  );
}
