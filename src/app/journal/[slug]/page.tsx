import Link from "next/link";
import { notFound } from "next/navigation";
import { ButtonLink, Container, FloralDivider, FramedImage, PageHero } from "@/components/ui/Section";
import { getJournalEntry, journalEntries, pageHeroImages } from "@/data/home";

export function generateStaticParams() {
  return journalEntries.map((j) => ({ slug: j.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return { title: `${getJournalEntry(slug)?.title ?? "Journal"} — KalyanMithra` };
}

export default async function JournalEntryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const entry = getJournalEntry(slug);
  if (!entry) notFound();
  const more = journalEntries.filter((j) => j.slug !== slug).slice(0, 3);

  return (
    <>
      <PageHero
        title={entry.category}
        crumbs={[{ label: "Home", href: "/home" }, { label: "Journal", href: "/journal" }, { label: "Article" }]}
        image={pageHeroImages.journal}
      />
      <article className="py-14 md:py-20">
        <Container className="max-w-3xl">
          <p className="label-caps text-center text-gold">{entry.date}</p>
          <h1 className="title-serif mt-3 text-center text-[30px] text-ink md:text-[44px]">{entry.title}</h1>
          <FramedImage src={entry.image} position="50% 30%" className="mt-10 aspect-[16/9]" sizes="(min-width:768px) 720px, 92vw" priority />
          <div className="mt-10 space-y-5 text-[15px] leading-8 text-ink/85">
            <p className="font-display text-[21px] italic leading-9 text-brand">{entry.excerpt}</p>
            <p>
              Finding a life partner is one of the most meaningful journeys a family takes together. In this article, our team of
              relationship advisors shares the practical lessons they have learned from thousands of conversations with couples and parents.
            </p>
            <p>
              Start with honesty about what truly matters to you — values, lifestyle and long-term goals — and give each other the
              space to talk openly. Involve your families early, respect traditions on both sides, and never rush a decision that
              should feel calm and certain.
            </p>
            <p>
              This is a sample article for the KalyanMithra demo. The full journal, written by our editorial team, will be published
              with the next phase of the platform.
            </p>
          </div>
        </Container>
      </article>
      <section className="bg-sand py-14 md:py-20">
        <Container>
          <FloralDivider className="mb-10" />
          <h2 className="title-serif text-center text-[26px] text-ink md:text-[34px]">More from the journal</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {more.map((p) => (
              <Link key={p.slug} href={`/journal/${p.slug}`} className="group">
                <FramedImage src={p.image} position="50% 25%" className="aspect-[4/3]" sizes="(min-width:768px) 30vw, 92vw" />
                <p className="label-caps mt-4 text-gold">{p.category}</p>
                <p className="title-serif mt-1 text-[19px] text-ink group-hover:text-brand">{p.title}</p>
              </Link>
            ))}
          </div>
          <div className="mt-10 text-center">
            <ButtonLink href="/journal" variant="outline">Back to the journal</ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
