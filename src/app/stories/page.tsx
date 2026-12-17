import { FeatureBlock } from "@/components/ui/FeatureBlock";
import { ButtonLink, Container, FloralDivider, PageHero, SectionTitle } from "@/components/ui/Section";
import { pageHeroImages, successStories } from "@/data/home";

export const metadata = { title: "Success Stories — KalyanMithra" };

export default function StoriesPage() {
  return (
    <>
      <PageHero
        title="Success Stories"
        crumbs={[{ label: "Home", href: "/home" }, { label: "Stories" }]}
        image={pageHeroImages.stories}
        subtitle="Real couples, real families — and the moment they knew."
      />

      <section className="py-16 md:py-24">
        <Container>
          <SectionTitle
            eyebrow="18,000+ happy couples"
            title={<>Every match is a <strong className="font-semibold">story worth telling</strong></>}
            className="mb-16 md:mb-20"
          />
          <div className="space-y-16 md:space-y-24">
            {successStories.map((s, i) => (
              <FeatureBlock key={s.couple} image={s.image} position="50% 30%" flip={i % 2 === 1}>
                <p className="label-caps text-gold">{s.married} · {s.city}</p>
                <h2 className="title-serif mt-2 text-[28px] text-brand md:text-[34px]">{s.couple}</h2>
                <p className="mt-4 max-w-md font-display text-[19px] italic leading-8 text-ink/80">“{s.story}”</p>
              </FeatureBlock>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-sand py-16 md:py-20">
        <Container className="text-center">
          <FloralDivider className="mb-10" />
          <h2 className="title-serif text-[28px] text-ink md:text-[38px]">Your story could be next</h2>
          <p className="mx-auto mt-4 max-w-lg text-[14px] leading-7 text-muted">
            Found your partner on KalyanMithra? We would love to celebrate you. Share your story with our team.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/register">Begin your story</ButtonLink>
            <ButtonLink href="/contact" variant="outline">Share your story</ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
