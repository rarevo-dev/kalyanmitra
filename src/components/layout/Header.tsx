"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Crown, Menu, X } from "lucide-react";
import { Logo } from "@/components/ui/Brand";
import { navItems } from "@/data/home";
import { usePlan } from "@/components/plans/usePlan";

/** Logo left, links right, floating over the dark hero photo — turns solid on scroll. */
export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { plan } = usePlan();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Profile pages have no photo banner, so the header is solid there
  const noHero = /^\/profiles\/[^/]+/.test(pathname);
  const solid = scrolled || open || noHero;
  const onPhoto = !solid;
  const isActive = (href: string) => (href === "/home" ? pathname === "/home" : pathname.startsWith(href));

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid ? "bg-canvas/95 shadow-[0_1px_0_var(--color-line),0_6px_20px_rgba(43,33,28,0.06)] backdrop-blur" : "bg-gradient-to-b from-black/60 to-transparent"
      }`}
    >
      <div className={`site-container flex items-center justify-between gap-6 transition-all ${solid ? "h-16 lg:h-[72px]" : "h-[72px] lg:h-[96px]"}`}>
        <Logo light={onPhoto} />

        <nav aria-label="Main" className="hidden items-center gap-7 xl:flex 2xl:gap-9">
          {navItems.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={`relative font-display text-[15px] font-bold uppercase tracking-[0.04em] transition after:absolute after:-bottom-2 after:left-1/2 after:h-[2px] after:w-5 after:-translate-x-1/2 after:bg-brand after:transition after:duration-300 ${
                isActive(n.href) ? `${onPhoto ? "text-white" : "text-ink"} after:scale-x-100` : `${onPhoto ? "text-white/85 hover:text-white" : "text-ink/75 hover:text-ink"} after:scale-x-0 hover:after:scale-x-100`
              }`}
            >
              {n.label}
            </Link>
          ))}
          <span className={`h-5 w-px ${onPhoto ? "bg-white/30" : "bg-ink/20"}`} />
          {plan ? (
            <Link href="/plans" className="flex items-center gap-1.5 text-[13px] font-semibold text-gold">
              <Crown className="h-4 w-4" /> {plan.name}
            </Link>
          ) : (
            <Link href="/login" className={`font-display text-[15px] font-bold uppercase tracking-[0.04em] ${onPhoto ? "text-white/85 hover:text-white" : "text-ink/75 hover:text-ink"}`}>
              Login
            </Link>
          )}
          <Link href="/register" className="label-caps rounded-card bg-brand px-5 py-3 text-white transition hover:bg-brand-dark">
            Register
          </Link>
        </nav>

        <div className="flex items-center gap-2 xl:hidden">
          <Link href="/register" className="label-caps rounded-card bg-brand px-3.5 py-2 text-[10px] text-white">
            Register
          </Link>
          <button
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            className={`flex h-10 w-10 items-center justify-center ${onPhoto ? "text-white" : "text-ink"}`}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="animate-fade-up h-[calc(100dvh-64px)] overflow-y-auto border-t border-line bg-canvas xl:hidden">
          <nav aria-label="Mobile" className="site-container flex flex-col py-6">
            {navItems.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className={`title-serif border-b border-line py-4 text-[22px] ${isActive(n.href) ? "text-brand" : "text-ink"}`}
              >
                {n.label}
              </Link>
            ))}
            <div className="mt-8 grid grid-cols-2 gap-3">
              <Link href="/login" className="label-caps rounded-card border border-brand py-3.5 text-center text-brand">Login</Link>
              <Link href="/register" className="label-caps rounded-card bg-brand py-3.5 text-center text-white">Register Free</Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
