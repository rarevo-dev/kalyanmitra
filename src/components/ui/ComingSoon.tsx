import Link from "next/link";
import type { ReactNode } from "react";
import { ButtonLink, Container, FloralMark, PageHero } from "@/components/ui/Section";
import { pageHeroImages } from "@/data/home";

/** Placeholder used by routes that arrive in later phases. */
export function ComingSoon({ title, note, children }: { title: string; note?: string; children?: ReactNode }) {
  return (
    <>
      <PageHero title={title} crumbs={[{ label: "Home", href: "/home" }, { label: title }]} image={pageHeroImages.generic} />
      <section className="py-16 md:py-24">
        <Container className="max-w-2xl text-center">
          <FloralMark className="mx-auto h-10 w-20 text-gold" />
          <h2 className="title-serif mt-4 text-[28px] text-ink">Coming soon</h2>
          <p className="mt-3 text-[15px] leading-7 text-muted">
            {note ?? "This page is part of the next phase of KalyanMithra and is being designed right now."}
          </p>
          {children}
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/home">Back to Home</ButtonLink>
            <ButtonLink href="/profiles" variant="outline">Browse Profiles</ButtonLink>
          </div>
          <p className="mt-6 text-xs text-muted">
            Need help? <Link href="/contact" className="font-semibold text-brand">Contact us</Link>
          </p>
        </Container>
      </section>
    </>
  );
}
