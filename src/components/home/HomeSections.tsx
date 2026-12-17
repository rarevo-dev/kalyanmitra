import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, Lock, HeartHandshake, Users } from "lucide-react";
import { AppleIcon, GooglePlayIcon, InstagramIcon } from "@/components/ui/Brand";
import { FeatureBlock } from "@/components/ui/FeatureBlock";
import {
  ButtonLink,
  Container,
  FloralDivider,
  FramedImage,
  SectionTitle,
  TextLink,
} from "@/components/ui/Section";
import {
  instagramGrid,
  journalEntries,
  profileCategories,
  services,
  stats,
  steps,
  successStories,
} from "@/data/home";

export function Welcome() {
  return (
    <section className="pb-16 pt-20 md:pb-20 md:pt-24">
      <Container className="text-center">
        <SectionTitle
          eyebrow="Welcome to KalyanMithra"
          title={
            <>
              Discover the <strong className="font-semibold">perfect match</strong> for your family, the <strong className="font-semibold">graceful way</strong>
            </>
          }
          text="For over a decade we have helped Indian families find life partners with care, privacy and respect for tradition. Every profile is verified, every conversation is private, and every step is guided by people who understand what marriage means to you."
          className="!max-w-4xl"
        />
        <dl className="mx-auto mt-12 grid max-w-4xl grid-cols-2 gap-y-8 md:grid-cols-4">
          {stats.map((s, i) => (
            <div key={s.label} className={`px-4 ${i > 0 ? "md:border-l md:border-line" : ""}`}>
              <dt className="font-num text-[26px] text-brand md:text-[32px]">{s.value}</dt>
              <dd className="label-caps mt-1 text-muted">{s.label}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}

export function Services() {
  return (
    <section className="pb-20 md:pb-28">
      <Container className="space-y-16 md:space-y-24">
        {services.map((s, i) => (
          <FeatureBlock key={s.title} image={s.image} position={s.position} flip={i % 2 === 1}>
            <p className="font-num text-[13px] text-gold">0{i + 1}</p>
            <h3 className="title-serif mt-2 text-[26px] text-brand md:text-[32px]">{s.title}</h3>
            <p className="mt-4 max-w-md text-[14px] leading-7 text-muted">{s.text}</p>
            <TextLink href={s.href} className="mt-7">{s.cta}</TextLink>
          </FeatureBlock>
        ))}
      </Container>
    </section>
  );
}

const stepIcons = [Users, HeartHandshake, ShieldCheck];

export function HowItWorks() {
  return (
    <section className="bg-sand py-20 md:py-24">
      <Container>
        <SectionTitle eyebrow="How it works" title="Three simple steps" />
        <ol className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
          {steps.map((s, i) => {
            const Icon = stepIcons[i];
            return (
              <li key={s.title} className="relative text-center">
                <span className="title-serif absolute left-1/2 top-0 -translate-x-1/2 -translate-y-6 text-[90px] text-white/80 select-none">
                  {["I", "II", "III"][i]}
                </span>
                <span className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-gold/60 bg-canvas text-brand">
                  <Icon className="h-6 w-6" strokeWidth={1.4} />
                </span>
                <h3 className="title-serif relative mt-6 text-[22px] text-ink">{s.title}</h3>
                <p className="relative mx-auto mt-3 max-w-xs text-[14px] leading-7 text-muted">{s.text}</p>
              </li>
            );
          })}
        </ol>
        <div className="mt-12 text-center">
          <ButtonLink href="/register">Register Free</ButtonLink>
        </div>
      </Container>
    </section>
  );
}

/** Round category portraits — like "Our Vendors" in the reference. Links into /profiles. */
export function ExploreCategories() {
  return (
    <section className="py-20 md:py-24">
      <Container>
        <SectionTitle eyebrow="Explore" title="Find your community" text="Browse verified brides and grooms by what matters to you." />
        <div className="no-scrollbar -mx-5 mt-12 flex snap-x gap-6 overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:grid-cols-4 md:gap-8 md:px-0 lg:grid-cols-7">
          {profileCategories.map((c) => (
            <Link key={c.title} href={c.href} className="group w-32 shrink-0 snap-start text-center md:w-auto">
              <span className="relative mx-auto block aspect-square w-full overflow-hidden rounded-full border border-line p-1.5 transition group-hover:border-gold">
                <span className="relative block h-full w-full overflow-hidden rounded-full">
                  <Image src={c.image} alt="" fill sizes="160px" className="object-cover transition duration-500 group-hover:scale-110" style={{ objectPosition: c.position }} />
                </span>
              </span>
              <span className="title-serif mt-4 block text-[18px] text-ink group-hover:text-brand">{c.title}</span>
              <span className="mt-0.5 block text-[12px] text-muted">{c.count}</span>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}

/** Big framed story + three framed thumbnails — the right-hand page of the reference. */
export function StoriesShowcase() {
  const [main, ...rest] = successStories;
  return (
    <section className="relative py-20 md:py-24">
      <div className="absolute inset-x-0 bottom-0 top-1/3 bg-sand" aria-hidden="true" />
      <Container className="relative">
        <SectionTitle eyebrow="Success stories" title="Love stories that began here" />
        <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-[1.6fr_1fr] lg:gap-8">
          <FramedImage src={main.image} position="50% 30%" className="aspect-[16/10] lg:aspect-auto lg:min-h-[420px]" sizes="(min-width:1024px) 60vw, 92vw" />
          <div className="frame flex flex-col justify-center !p-8 md:!p-10">
            <p className="label-caps text-gold">{main.married} · {main.city}</p>
            <h3 className="title-serif mt-3 text-[30px] text-brand">{main.couple}</h3>
            <p className="mt-4 font-display text-[20px] italic leading-8 text-ink/80">“{main.story}”</p>
            <TextLink href="/stories" className="mt-7 self-start">Read their story</TextLink>
          </div>
        </div>
        <div className="mt-6 grid grid-cols-3 gap-3 md:gap-6 lg:gap-8">
          {rest.slice(0, 3).map((s) => (
            <Link key={s.couple} href="/stories" className="group">
              <FramedImage src={s.image} position="50% 30%" className="aspect-[4/3]" sizes="30vw" />
              <p className="title-serif mt-3 hidden text-center text-[17px] text-ink group-hover:text-brand sm:block">{s.couple}</p>
            </Link>
          ))}
        </div>
        <div className="mt-10 text-center">
          <ButtonLink href="/stories" variant="outline">All success stories</ButtonLink>
        </div>
      </Container>
    </section>
  );
}

export function KalyanAssist() {
  return (
    <section className="py-20 md:py-28">
      <Container>
        <FloralDivider className="mb-14" />
        <div className="grid items-center gap-10 md:grid-cols-2 lg:gap-16">
          <div className="relative">
            <FramedImage src="/images/hd/assist-henna-hands.webp" className="aspect-[4/5]" />
            <div className="frame absolute -bottom-8 -right-4 hidden w-44 md:block lg:-right-10 lg:w-52">
              <div className="relative aspect-square">
                <Image src="/images/hd/insta-3.webp" alt="" fill sizes="220px" className="object-cover" />
              </div>
            </div>
          </div>
          <div>
            <p className="label-caps text-gold">KalyanMithra Assist</p>
            <h2 className="title-serif mt-3 text-[30px] text-ink md:text-[40px]">
              A personal advisor <em className="font-normal normal-case italic text-brand">for your family</em>
            </h2>
            <p className="mt-5 text-[14px] leading-7 text-muted md:text-[15px]">
              Let an experienced relationship manager do the searching. We understand your traditions, shortlist suitable matches,
              verify backgrounds and arrange the first family conversations — while you focus on getting to know the right person.
            </p>
            <ul className="mt-6 space-y-3 text-[14px] text-ink/85">
              {["Hand-picked matches every week", "Horoscope & background checks", "Family meetings arranged for you"].map((t) => (
                <li key={t} className="flex items-center gap-3">
                  <span className="h-px w-6 bg-gold" /> {t}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/assist">Explore Assist</ButtonLink>
              <ButtonLink href="/contact" variant="outline">Talk to us</ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function JournalPreview() {
  const posts = journalEntries.slice(0, 3);
  return (
    <section className="bg-sand py-20 md:py-24">
      <Container>
        <SectionTitle eyebrow="The Journal" title="Wedding wisdom & inspiration" />
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {posts.map((p) => (
            <article key={p.slug} className="group">
              <Link href={`/journal/${p.slug}`}>
                <FramedImage src={p.image} position="50% 25%" className="aspect-[4/3]" sizes="(min-width:768px) 30vw, 92vw" />
              </Link>
              <p className="label-caps mt-5 text-gold">{p.category}</p>
              <h3 className="title-serif mt-2 text-[21px] text-ink transition group-hover:text-brand">
                <Link href={`/journal/${p.slug}`}>{p.title}</Link>
              </h3>
              <p className="mt-2 text-[13px] text-muted">{p.date}</p>
            </article>
          ))}
        </div>
        <div className="mt-10 text-center">
          <TextLink href="/journal">Visit the journal</TextLink>
        </div>
      </Container>
    </section>
  );
}

export function AppBand() {
  return (
    <section className="py-20 md:py-24">
      <Container>
        <div className="grid items-center gap-10 md:grid-cols-[1fr_1.1fr]">
          <div className="order-2 md:order-1">
            <p className="label-caps text-gold">KalyanMithra App</p>
            <h2 className="title-serif mt-3 text-[30px] text-ink md:text-[40px]">Your matches, wherever you are</h2>
            <p className="mt-4 max-w-md text-[14px] leading-7 text-muted">
              Get instant match alerts, chat privately with accepted interests and share profiles with family — all from your phone.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              {[
                { Icon: GooglePlayIcon, top: "Get it on", name: "Google Play" },
                { Icon: AppleIcon, top: "Download on the", name: "App Store" },
              ].map(({ Icon, top, name }) => (
                <a key={name} href="#" className="flex items-center gap-3 rounded-card bg-night px-5 py-2.5 text-white transition hover:bg-brand-dark">
                  <Icon className="h-6 w-6" />
                  <span className="leading-tight">
                    <span className="block text-[10px] text-white/70">{top}</span>
                    <span className="block text-[15px] font-semibold">{name}</span>
                  </span>
                </a>
              ))}
            </div>
            <p className="mt-6 flex items-center gap-2 text-[12px] text-muted">
              <Lock className="h-3.5 w-3.5" /> Photos and contact details stay private until you choose to share them.
            </p>
          </div>
          <div className="order-1 grid grid-cols-2 gap-4 md:order-2">
            <FramedImage src="/images/hd/blog-relationship.webp" position="50% 30%" className="aspect-[3/4] translate-y-6" sizes="25vw" />
            <FramedImage src="/images/hd/insta-4.webp" position="50% 20%" className="aspect-[3/4]" sizes="25vw" />
          </div>
        </div>
      </Container>
    </section>
  );
}

export function CtaBanner() {
  return (
    <section className="relative overflow-hidden">
      <div className="relative h-[420px] md:h-[460px] 2xl:h-[540px]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-4 z-[1] border border-white/25 md:inset-8" />
        <Image src="/images/hd/hero-couple-lights.webp" alt="" fill sizes="100vw" className="object-cover object-[center_40%]" />
        <div className="absolute inset-0 bg-black/65" />
        <div className="relative flex h-full flex-col items-center justify-center px-5 pt-10 text-center text-white">
          <p className="label-caps text-white/80">Begin today</p>
          <h2 className="title-serif mt-4 max-w-3xl text-[34px] md:text-[54px]">Your forever is one step away</h2>
          <p className="mt-4 max-w-lg text-[14px] text-white/85">Registration is free and takes less than five minutes.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/register" variant="cream">Register Free</ButtonLink>
            <ButtonLink href="/profiles" variant="light">Browse Profiles</ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}

export function InstagramStrip() {
  return (
    <section className="py-16 md:py-20">
      <Container>
        <div className="text-center">
          <p className="label-caps text-gold">Follow along</p>
          <a href="https://instagram.com/" target="_blank" rel="noreferrer" className="title-serif mt-2 inline-block text-[26px] text-ink hover:text-brand">
            @kalyanmithra
          </a>
        </div>
        <div className="mt-8 grid grid-cols-3 gap-2 md:grid-cols-6 md:gap-3">
          {instagramGrid.map((src, i) => (
            <a key={src} href="https://instagram.com/" target="_blank" rel="noreferrer" aria-label={`Instagram post ${i + 1}`} className="group relative aspect-square overflow-hidden">
              <Image src={src} alt="" fill sizes="(min-width:768px) 16vw, 33vw" className="object-cover transition duration-500 group-hover:scale-110" style={{ objectPosition: "50% 25%" }} />
              <span className="absolute inset-0 flex items-center justify-center bg-brand-dark/0 text-white opacity-0 transition group-hover:bg-brand-dark/40 group-hover:opacity-100">
                <InstagramIcon className="h-6 w-6" />
              </span>
            </a>
          ))}
        </div>
      </Container>
    </section>
  );
}
