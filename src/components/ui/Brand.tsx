import Link from "next/link";
import type { SVGProps } from "react";

/** Two interlocked rings — the KalyanMithra mark. */
export function LogoMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 40 28" fill="none" aria-hidden="true" {...props}>
      <circle cx="15" cy="16" r="8" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="25" cy="16" r="8" stroke="currentColor" strokeWidth="1.3" />
      <path d="M25 6.2l1.8-2.2h-3.6L25 6.2z" fill="currentColor" />
    </svg>
  );
}

/** Bold slab wordmark with the rings mark, like the reference ("JAKE & KATE"). */
export function Logo({ light = false, className = "" }: { light?: boolean; className?: string }) {
  return (
    <Link href="/home" aria-label="KalyanMithra home" className={`group flex items-center gap-2 leading-none ${className}`}>
      <LogoMark className={`h-5 w-7 transition group-hover:scale-110 ${light ? "text-brand" : "text-brand"}`} />
      <span className={`font-display text-[20px] font-bold uppercase tracking-[0.04em] transition-colors sm:text-[24px] ${light ? "text-white" : "text-ink"}`}>
        Kalyan<span className={`amp px-0.5 text-[1.05em] ${light ? "text-gold" : "text-brand"}`}>&amp;</span>Mithra
      </span>
    </Link>
  );
}

type IconProps = SVGProps<SVGSVGElement>;

export function InstagramIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function FacebookIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M13.5 21v-7.5h2.6l.4-3H13.5V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.8v3h2.6V21h3.1z" />
    </svg>
  );
}

export function YoutubeIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M21.6 7.2a2.5 2.5 0 00-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 002.4 7.2 26 26 0 002 12a26 26 0 00.4 4.8 2.5 2.5 0 001.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 001.8-1.8A26 26 0 0022 12a26 26 0 00-.4-4.8zM10 15V9l5.2 3L10 15z" />
    </svg>
  );
}

export function PinterestIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 2a10 10 0 00-3.6 19.3c-.1-.8-.2-2 0-2.9l1.2-5s-.3-.6-.3-1.5c0-1.4.8-2.5 1.8-2.5.9 0 1.3.7 1.3 1.5 0 .9-.6 2.2-.9 3.4-.2 1 .5 1.9 1.6 1.9 1.9 0 3.3-2 3.3-4.9 0-2.5-1.8-4.3-4.4-4.3-3 0-4.8 2.3-4.8 4.6 0 .9.4 1.9.8 2.4l.1.4-.3 1.2c0 .2-.2.3-.4.2-1.3-.6-2.1-2.5-2.1-4 0-3.3 2.4-6.3 6.9-6.3 3.6 0 6.4 2.6 6.4 6 0 3.6-2.3 6.5-5.4 6.5-1.1 0-2.1-.6-2.4-1.2l-.7 2.5c-.2.9-.9 2.1-1.3 2.8A10 10 0 1012 2z" />
    </svg>
  );
}

export const socialLinks = [
  { label: "Instagram", href: "https://instagram.com/", Icon: InstagramIcon, color: "#C13584" },
  { label: "Facebook", href: "https://facebook.com/", Icon: FacebookIcon, color: "#1877F2" },
  { label: "YouTube", href: "https://youtube.com/", Icon: YoutubeIcon, color: "#FF0000" },
  { label: "Pinterest", href: "https://pinterest.com/", Icon: PinterestIcon, color: "#E60023" },
];

export function GooglePlayIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path d="M4 2.5l10.2 9.5L4 21.5c-.4-.2-.6-.6-.6-1.1V3.6c0-.5.2-.9.6-1.1z" fill="#34A853" />
      <path d="M17.6 8.8L14.2 12 4 2.5c.2-.1.5-.1.8 0l12.8 6.3z" fill="#4285F4" />
      <path d="M17.6 15.2L4.8 21.5c-.3.1-.6.1-.8 0L14.2 12l3.4 3.2z" fill="#EA4335" />
      <path d="M21 12c0 .5-.3.9-.7 1.1l-2.7 2.1L14.2 12l3.4-3.2 2.7 2.1c.4.2.7.6.7 1.1z" fill="#FBBC04" />
    </svg>
  );
}

export function AppleIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M16.37 1.43c0 1.14-.5 2.27-1.18 3.08-.74.9-1.99 1.57-2.99 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.57-2.27 1.2-2.98.81-.94 2.15-1.64 3.25-1.68.03.13.06.28.06.43zm4.56 15.71c-.03.07-.46 1.58-1.52 3.12-.94 1.34-1.94 2.71-3.43 2.71-1.52 0-1.9-.88-3.63-.88-1.7 0-2.3.91-3.67.91-1.38 0-2.33-1.26-3.43-2.8-1.29-1.82-2.32-4.63-2.32-7.28 0-4.28 2.8-6.55 5.55-6.55 1.45 0 2.67.95 3.6.95.86 0 2.22-1.01 3.9-1.01.61 0 2.89.06 4.37 2.19-.13.09-2.38 1.37-2.38 4.19 0 3.26 2.85 4.42 2.96 4.45z" />
    </svg>
  );
}
