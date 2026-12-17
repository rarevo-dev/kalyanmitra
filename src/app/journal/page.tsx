import Link from "next/link";
import { Container, FramedImage, PageHero, TextLink } from "@/components/ui/Section";
import { journalEntries, pageHeroImages } from "@/data/home";

export const metadata = { title: "The Journal — KalyanMithra" };

export default async function JournalPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { category } = await searchParams;
  const categories = ["All", ...Array.from(new Set(journalEntries.map((j) => j.category)))];
  const active = typeof category === "string" && categories.includes(category) ? category : "All";
  const list = active === "All" ? journalEntries : journalEntries.filter((j) => j.category === active);
  const [featured, ...rest] = list;

  return (
    <>
      <PageHero
        title="The Journal"
        crumbs={[{ label: "Home", href: "/home" }, { label: "Journal" }]}
        image={pageHeroImages.journal}
        subtitle="Advice, traditions and inspiration for couples and families."
      />

      <section className="py-14 md:py-20">
        <Container>
          <div className="no-scrollbar -mx-5 mb-12 flex gap-6 overflow-x-auto border-b border-line px-5 md:mx-0 md:justify-center md:px-0">
            {categories.map((c) => (
              <Link
                key={c}
                href={c === "All" ? "/journal" : `/journal?category=${encodeURIComponent(c)}`}
                scroll={false}
                className={`label-caps shrink-0 border-b-2 pb-3 transition ${
                  c === active ? "border-brand text-brand" : "border-transparent text-muted hover:text-ink"
                }`}
              >
                {c}
              </Link>
            ))}
          </div>

          {featured && (
            <article className="grid items-center gap-8 md:grid-cols-[1.3fr_1fr] lg:gap-14">
              <Link href={`/journal/${featured.slug}`}>
                <FramedImage src={featured.image} position="50% 30%" className="aspect-[16/10]" sizes="(min-width:768px) 55vw, 92vw" priority />
              </Link>
              <div>
                <p className="label-caps text-gold">{featured.category} · {featured.date}</p>
                <h2 className="title-serif mt-3 text-[28px] text-ink md:text-[36px]">
                  <Link href={`/journal/${featured.slug}`} className="hover:text-brand">{featured.title}</Link>
                </h2>
                <p className="mt-4 text-[14px] leading-7 text-muted">{featured.excerpt}</p>
                <TextLink href={`/journal/${featured.slug}`} className="mt-7">Read more</TextLink>
              </div>
            </article>
          )}

          <div className="mt-16 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((p) => (
              <article key={p.slug} className="group">
                <Link href={`/journal/${p.slug}`}>
                  <FramedImage src={p.image} position="50% 25%" className="aspect-[4/3]" sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 92vw" />
                </Link>
                <p className="label-caps mt-5 text-gold">{p.category}</p>
                <h3 className="title-serif mt-2 text-[21px] text-ink group-hover:text-brand">
                  <Link href={`/journal/${p.slug}`}>{p.title}</Link>
                </h3>
                <p className="mt-2 text-[13px] leading-6 text-muted">{p.excerpt}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
