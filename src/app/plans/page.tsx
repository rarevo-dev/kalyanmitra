import { PlanCards } from "@/components/plans/PlanCards";
import { Container, PageHero, SectionTitle } from "@/components/ui/Section";

export const metadata = { title: "Plans — KalyanMithra" };

const faqs = [
  ["What does a profile view mean?", "Each unlock shows one member's name, clear photos and phone number. Profiles you unlock stay open for the whole plan."],
  ["Can I browse without a plan?", "Yes. Anyone can browse verified profiles with basic details. A plan is only needed to see names, photos and numbers."],
  ["What happens when my plan ends?", "Unlocked profiles lock again. You can renew or choose a bigger plan at any time."],
];

export default async function PlansPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const { from } = await searchParams;
  const returnTo = typeof from === "string" && from.startsWith("/profiles/") ? from : undefined;
  return (
    <>
      <PageHero
        title="Membership Plans"
        crumbs={[{ label: "Home", href: "/home" }, { label: "Plans" }]}
        image="/images/hd/hero-couple-lights.webp"
        subtitle="Unlock names, clear photos and phone numbers of the profiles you like."
      />
      <section className="py-16 md:py-24">
        <Container>
          <SectionTitle eyebrow="Choose your plan" title="Simple, honest pricing" className="mb-14" />
          <PlanCards returnTo={returnTo} />
        </Container>
      </section>
      <section className="bg-sand py-16 md:py-20">
        <Container className="max-w-3xl">
          <SectionTitle title="Questions" className="mb-8" />
          <div className="space-y-3">
            {faqs.map(([q, a]) => (
              <details key={q} className="frame group !p-5">
                <summary className="cursor-pointer list-none font-display text-[18px] font-bold text-ink marker:hidden">
                  {q}
                </summary>
                <p className="mt-3 text-[14px] leading-6 text-muted">{a}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
