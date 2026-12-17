import { Check } from "lucide-react";
import { FeatureBlock } from "@/components/ui/FeatureBlock";
import { ButtonLink, Container, PageHero, SectionTitle } from "@/components/ui/Section";
import { assistPlans, pageHeroImages } from "@/data/home";

export const metadata = { title: "KalyanMithra Assist — Personal Matchmaking" };

export default function AssistPage() {
  return (
    <>
      <PageHero
        title="KalyanMithra Assist"
        crumbs={[{ label: "Home", href: "/home" }, { label: "Assist" }]}
        image={pageHeroImages.assist}
        subtitle="Personal matchmaking by experienced relationship managers."
      />

      <section className="py-16 md:py-24">
        <Container>
          <FeatureBlock image="/images/hd/assist-henna-hands.webp" priority>
            <p className="label-caps text-gold">How Assist works</p>
            <h2 className="title-serif mt-2 text-[28px] text-brand md:text-[34px]">We search, you decide</h2>
            <ol className="mt-5 space-y-3 text-[14px] leading-7 text-muted">
              <li><span className="title-serif mr-2 text-[18px] text-gold">I.</span> Meet your advisor and share what matters to your family.</li>
              <li><span className="title-serif mr-2 text-[18px] text-gold">II.</span> Receive hand-picked, verified matches every week.</li>
              <li><span className="title-serif mr-2 text-[18px] text-gold">III.</span> We arrange calls and family meetings when you are ready.</li>
            </ol>
          </FeatureBlock>
        </Container>
      </section>

      <section className="bg-sand py-16 md:py-24">
        <Container>
          <SectionTitle eyebrow="Plans" title="Choose your Assist plan" text="Sample pricing for the demo — payments arrive in a later phase." />
          <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-3">
            {assistPlans.map((p) => (
              <div key={p.name} className={`frame flex flex-col !p-8 ${p.featured ? "outline outline-1 outline-gold md:-translate-y-3" : ""}`}>
                {p.featured && <p className="label-caps mb-3 text-gold">Most chosen</p>}
                <h3 className="title-serif text-[24px] text-ink">{p.name}</h3>
                <p className="mt-3">
                  <span className="font-num text-[30px] text-brand">{p.price}</span>
                  <span className="ml-1 text-[13px] text-muted">/ {p.period}</span>
                </p>
                <ul className="mt-6 flex-1 space-y-3 text-[13px] text-ink/80">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" /> {f}
                    </li>
                  ))}
                </ul>
                <ButtonLink href="/contact" variant={p.featured ? "primary" : "outline"} className="mt-8">
                  Request a call
                </ButtonLink>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
