import Link from "next/link";
import { notFound } from "next/navigation";
import { ProfileView } from "@/components/plans/ProfileView";
import { ProfileCard } from "@/components/profiles/ProfileCard";
import { Container, SectionTitle } from "@/components/ui/Section";
import { allProfiles, getProfile } from "@/data/home";

export function generateStaticParams() {
  return allProfiles.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return { title: `Profile ${id} — KalyanMithra` };
}

export default async function ProfileDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const p = getProfile(id);
  if (!p) notFound();

  const details: [string, string][] = [
    ["Age", `${p.age} years`],
    ["Height", p.height],
    ["Religion", p.religion],
    ["Community", p.community],
    ["Mother tongue", p.motherTongue],
    ["Education", p.education],
    ["Profession", p.profession],
    ["Location", p.location],
  ];

  const primary = p.tags.find((t) => t !== "brides" && t !== "grooms");
  const similar = allProfiles
    .filter((x) => x.id !== p.id && x.gender === p.gender && (!primary || x.tags.includes(primary)))
    .concat(allProfiles.filter((x) => x.id !== p.id && x.gender === p.gender))
    .filter((x, i, arr) => arr.findIndex((y) => y.id === x.id) === i)
    .slice(0, 4);

  return (
    <>
      {/* No photo banner here: the page opens straight on the profile */}
      <div className="border-b border-line bg-sand pt-16 md:pt-24 lg:pt-[104px]">
        <Container className="flex h-10 items-center justify-between gap-4 text-[12px]">
          <nav aria-label="Breadcrumb" className="flex min-w-0 items-center gap-2 text-muted">
            <Link href="/home" className="hover:text-brand">Home</Link>
            <span className="text-line">|</span>
            <Link href={`/profiles?type=${p.gender === "bride" ? "brides" : "grooms"}`} className="hover:text-brand">
              {p.gender === "bride" ? "Brides" : "Grooms"}
            </Link>
            <span className="text-line">|</span>
            <span className="font-num truncate text-ink">{p.id}</span>
          </nav>
          <Link href="/profiles" className="label-caps shrink-0 text-brand hover:text-gold">← All profiles</Link>
        </Container>
      </div>
      <section className="py-6 md:py-8">
        <Container>
          <ProfileView p={p} details={details} />
        </Container>
      </section>

      {similar.length > 0 && (
        <section className="bg-sand py-10 md:py-14">
          <Container>
            <SectionTitle title="Similar profiles" className="mb-8" />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
              {similar.map((s) => (
                <ProfileCard key={s.id} p={s} />
              ))}
            </div>
          </Container>
        </section>
      )}
    </>
  );
}
