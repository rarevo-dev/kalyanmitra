import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`site-container ${className}`}>{children}</div>;
}

/** Fine-line floral ornament used between sections. */
export function FloralMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 90 44" fill="none" stroke="currentColor" strokeWidth="0.9" strokeLinecap="round" aria-hidden="true" className={className}>
      <path d="M45 34c0-6 0-12 0-18" />
      <path d="M45 16c-3.5-1-6-4-5.5-7.5 3.2.3 5.6 3 5.5 7.5z" />
      <path d="M45 16c3.5-1 6-4 5.5-7.5-3.2.3-5.6 3-5.5 7.5z" />
      <path d="M45 16c-1.2-3.4 0-7 2.8-9-1.6 3-1.8 6-2.8 9z" />
      <circle cx="45" cy="17.5" r="1.6" />
      <path d="M45 28c-4-.2-8-2.6-9.5-6.5 4.2-.4 8 2 9.5 6.5z" />
      <path d="M45 26c4-.2 8-2.6 9.5-6.5-4.2-.4-8 2-9.5 6.5z" />
      <path d="M36 30c-5 0-9-2.5-11-6.5 3.2-1 7 .2 9.4 3" />
      <circle cx="28" cy="20" r="3.2" />
      <circle cx="28" cy="20" r="1.1" />
      <path d="M54 30c5 0 9-2.5 11-6.5-3.2-1-7 .2-9.4 3" />
      <circle cx="62" cy="20" r="3.2" />
      <circle cx="62" cy="20" r="1.1" />
      <path d="M45 34c-6 2-13 2-19-1M45 34c6 2 13 2 19-1" />
    </svg>
  );
}

/** Long hairlines with the floral ornament in the middle (like the reference). */
export function FloralDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-4 text-gold ${className}`} aria-hidden="true">
      <span className="h-px flex-1 bg-line" />
      <FloralMark className="h-10 w-20 shrink-0" />
      <span className="h-px flex-1 bg-line" />
    </div>
  );
}

export function SectionTitle({
  eyebrow,
  title,
  text,
  align = "center",
  className = "",
}: {
  eyebrow?: string;
  title: ReactNode;
  text?: ReactNode;
  align?: "center" | "left";
  className?: string;
}) {
  const center = align === "center";
  return (
    <div className={`${center ? "mx-auto max-w-2xl text-center" : "max-w-xl"} ${className}`}>
      {eyebrow && <p className="label-caps text-gold">{eyebrow}</p>}
      <h2 className="title-serif mt-3 text-[28px] text-ink md:text-[38px] 2xl:text-[44px]">{title}</h2>
      {center && <FloralMark className="mx-auto mt-3 h-8 w-16 text-gold" />}
      {text && <p className="mt-4 text-[14px] leading-7 text-muted md:text-[15px]">{text}</p>}
    </div>
  );
}

const buttonStyles = {
  primary: "bg-brand text-white hover:bg-brand-dark",
  outline: "border border-brand bg-transparent text-brand hover:bg-brand hover:text-white",
  light: "border border-white/80 bg-white/10 text-white backdrop-blur-sm hover:bg-panel hover:text-ink",
  cream: "bg-white text-brand-dark hover:bg-canvas",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: keyof typeof buttonStyles;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-card px-8 py-3.5 text-[12px] font-semibold uppercase tracking-[0.14em] shadow-[0_6px_18px_rgba(0,0,0,0.35)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(0,0,0,0.5)] active:translate-y-0 ${buttonStyles[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}

/** "READ MORE" style underlined text link. */
export function TextLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link
      href={href}
      className={`group/tl inline-flex items-center gap-2 border-b border-brand pb-1.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-brand transition hover:border-gold hover:text-gold ${className}`}
    >
      {children}
      <span aria-hidden="true" className="transition-transform group-hover/tl:translate-x-1">→</span>
    </Link>
  );
}

/** Inner-page hero: soft photo under a cocoa wash, breadcrumb, big serif title, straight edge with gold line and emblem. */
export function PageHero({
  title,
  crumbs,
  image,
  position = "50% 50%",
  subtitle,
}: {
  title: ReactNode;
  crumbs: { label: string; href?: string }[];
  image: string;
  position?: string;
  subtitle?: string;
}) {
  return (
    <section className="relative">
      <div className="relative h-[300px] overflow-hidden bg-brand-dark md:h-[360px] 2xl:h-[420px]">
      <Image src={image} alt="" fill priority sizes="100vw" quality={85} className="object-cover" style={{ objectPosition: position }} />
      <div className="absolute inset-0 bg-black/60" />
      <div className="relative flex h-full flex-col items-center justify-center px-5 pt-16 text-center text-white">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center justify-center gap-2 text-[13px] text-white/80">
          {crumbs.map((c, i) => (
            <span key={c.label} className="flex items-center gap-2">
              {i > 0 && <span className="text-white/50">|</span>}
              {c.href ? (
                <Link href={c.href} className="hover:text-white">{c.label}</Link>
              ) : (
                <span className="text-white">{c.label}</span>
              )}
            </span>
          ))}
        </nav>
        <h1 className="title-serif mt-4 text-[34px] md:text-[52px] 2xl:text-[60px]">{title}</h1>
        {subtitle && <p className="mt-3 max-w-xl text-[14px] text-white/85 md:text-[15px]">{subtitle}</p>}
      </div>
      {/* Thin inset gold frame line — replaces the old curve */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-4 bottom-4 top-[88px] border border-white/25 md:inset-x-8 md:bottom-8 md:top-[136px]" />
      </div>
      <HeroEmblem />
    </section>
  );
}

/** Round floral emblem sitting on the straight bottom edge of a photo banner. */
export function HeroEmblem({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`absolute bottom-0 left-1/2 z-10 -translate-x-1/2 translate-y-1/2 ${className}`}>
      <div className="flex items-center gap-3">
        <span className="hidden h-px w-16 bg-gold/60 sm:block md:w-28" />
        <span className="flex h-16 w-16 items-center justify-center rounded-full border border-gold/50 bg-canvas shadow-[0_6px_20px_rgba(0,0,0,0.35)] md:h-[72px] md:w-[72px]">
          <FloralMark className="h-7 w-12 text-gold" />
        </span>
        <span className="hidden h-px w-16 bg-gold/60 sm:block md:w-28" />
      </div>
    </div>
  );
}

/** Photo inside a white frame. */
export function FramedImage({
  src,
  alt = "",
  position = "50% 50%",
  className = "",
  imgClassName = "",
  sizes = "(min-width: 1024px) 40vw, 90vw",
  priority,
}: {
  src: string;
  alt?: string;
  position?: string;
  className?: string;
  imgClassName?: string;
  sizes?: string;
  priority?: boolean;
}) {
  return (
    <div className={`frame ${className}`}>
      <div className={`relative h-full w-full overflow-hidden bg-sand ${imgClassName}`}>
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} quality={90} className="object-cover transition duration-700 hover:scale-[1.03]" style={{ objectPosition: position }} />
      </div>
    </div>
  );
}
