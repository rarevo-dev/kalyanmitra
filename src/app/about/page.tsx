import { BadgeCheck, HeartHandshake, Lock, Users } from "lucide-react";
import { FeatureBlock } from "@/components/ui/FeatureBlock";
import { ButtonLink, Container, PageHero, SectionTitle } from "@/components/ui/Section";
import { pageHeroImages, stats } from "@/data/home";

export const metadata = { title: "About Us — KalyanMithra" };

const values = [
  { Icon: BadgeCheck, title: "Verified, always", text: "Mobile, ID and profile checks by real people before any profile goes live." },
  { Icon: Lock, title: "Privacy first", text: "Photos and contact details are shared only when you decide to share them." },
  { Icon: Users, title: "Family friendly", text: "Parents can register and manage profiles together with their son or daughter." },
  { Icon: HeartHandshake, title: "Personal care", text: "Advisors who speak your language and understand your traditions." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="Our Story"
        crumbs={[{ label: "Home", href: "/home" }, { label: "About" }]}
        image={pageHeroImages.about}
        subtitle="Bringing Indian families together since 2012."
      />

      <section className="py-16 md:py-24">
        <Container className="space-y-16 md:space-y-24">
          <FeatureBlock image="/images/hd/cat-nri.webp" position="50% 30%" priority>
            <p className="label-caps text-gold">Who we are</p>
            <h2 className="title-serif mt-2 text-[28px] text-brand md:text-[34px]">Matchmaking with heart</h2>
            <p className="mt-4 max-w-md text-[14px] leading-7 text-muted">
              KalyanMithra began in Kochi with a simple belief: finding a life partner should feel personal, safe and respectful
              of family traditions. Today we serve families across India and the world, while keeping that same personal touch.
            </p>
          </FeatureBlock>
          <FeatureBlock image="/images/hd/blog-first-meeting.webp" position="50% 30%" flip>
            <p className="label-caps text-gold">Our promise</p>
            <h2 className="title-serif mt-2 text-[28px] text-brand md:text-[34px]">Families together</h2>
            <p className="mt-4 max-w-md text-[14px] leading-7 text-muted">
              In India, a marriage brings two families together. That is why every feature we build — from parent registration to
              assisted matchmaking — is designed for the whole family, not just the individual.
            </p>
          </FeatureBlock>
        </Container>
      </section>

      <section className="bg-sand py-16 md:py-24">
        <Container>
          <SectionTitle eyebrow="What we stand for" title="Our values" />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ Icon, title, text }) => (
              <div key={title} className="frame !p-7 text-center">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-gold/60 text-brand">
                  <Icon className="h-6 w-6" strokeWidth={1.4} />
                </span>
                <h3 className="title-serif mt-5 text-[20px] text-ink">{title}</h3>
                <p className="mt-2 text-[13px] leading-6 text-muted">{text}</p>
              </div>
            ))}
          </div>
          <dl className="mx-auto mt-16 grid max-w-4xl grid-cols-2 gap-y-8 text-center md:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="font-num text-[28px] text-brand">{s.value}</dt>
                <dd className="label-caps mt-1 text-muted">{s.label}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section className="py-16 text-center md:py-20">
        <Container>
          <h2 className="title-serif text-[28px] text-ink md:text-[38px]">Ready to begin?</h2>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/register">Register Free</ButtonLink>
            <ButtonLink href="/contact" variant="outline">Contact us</ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
