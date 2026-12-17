import Link from "next/link";
import { Suspense } from "react";
import { SearchX } from "lucide-react";
import { ProfileCard } from "@/components/profiles/ProfileCard";
import { ProfileFilters } from "@/components/profiles/ProfileFilters";
import { ButtonLink, Container, PageHero } from "@/components/ui/Section";
import { filterProfiles, pageHeroImages, profileFilters, type ProfileQuery } from "@/data/home";

export const metadata = { title: "Browse Profiles — KalyanMithra" };

const one = (v: string | string[] | undefined) => (typeof v === "string" && v ? v : undefined);

export default async function ProfilesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const q: ProfileQuery = {
    type: one(sp.type),
    age: one(sp.age),
    religion: one(sp.religion),
    community: one(sp.community),
    location: one(sp.location),
  };
  const active = profileFilters.find((f) => f.key === q.type) ?? profileFilters[0];
  const shown = filterProfiles(q);

  // Category tabs keep the other filters
  const tabHref = (key: string) => {
    const next = new URLSearchParams();
    for (const [k, v] of Object.entries(q)) if (v && k !== "type") next.set(k, v);
    if (key !== "all") next.set("type", key);
    return `/profiles${next.size ? `?${next}` : ""}`;
  };

  return (
    <>
      <PageHero
        title={active.key === "all" ? "Browse Profiles" : active.label}
        crumbs={[{ label: "Home", href: "/home" }, { label: "Profiles" }]}
        image={pageHeroImages.profiles}
        subtitle="Verified profiles · Photos are visible after you log in"
      />

      <section className="py-12 md:py-16">
        <Container>
          <div aria-label="Profile categories" className="no-scrollbar -mx-5 mb-8 flex gap-2 overflow-x-auto px-5 md:mx-0 md:flex-wrap md:justify-center md:px-0 lg:mb-12">
            {profileFilters.map((f) => {
              const on = f.key === active.key;
              return (
                <Link
                  key={f.key}
                  href={tabHref(f.key)}
                  scroll={false}
                  aria-current={on ? "page" : undefined}
                  className={`label-caps shrink-0 rounded-card border px-5 py-2.5 transition ${
                    on ? "border-brand bg-brand text-white" : "border-line bg-panel text-ink/70 hover:border-brand hover:text-brand"
                  }`}
                >
                  {f.label}
                </Link>
              );
            })}
          </div>

          <div className="grid gap-8 lg:grid-cols-[260px_1fr] xl:gap-10 2xl:grid-cols-[300px_1fr] 2xl:gap-14">
            <Suspense>
              <ProfileFilters count={shown.length} />
            </Suspense>

            <div>
              <p className="mb-5 text-[14px] text-muted">
                <span className="font-num text-[18px] text-brand">{shown.length}</span>{" "}
                {shown.length === 1 ? "match" : "matches"} found
              </p>
              {shown.length ? (
                <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3 3xl:grid-cols-4">
                  {shown.map((p) => (
                    <ProfileCard key={p.id} p={p} />
                  ))}
                </div>
              ) : (
                <div className="frame py-16 text-center">
                  <SearchX className="mx-auto h-8 w-8 text-brand" />
                  <p className="mt-3 font-semibold text-ink">No profiles match these filters</p>
                  <p className="mt-1 text-[13px] text-muted">Try removing a filter or choosing a wider age range.</p>
                  <ButtonLink href="/profiles" variant="outline" className="mt-6">
                    See all profiles
                  </ButtonLink>
                </div>
              )}
            </div>
          </div>

          <div className="mt-14 bg-sand px-6 py-10 text-center">
            <p className="title-serif text-[24px] text-ink">Want to see photos and contact details?</p>
            <p className="mt-1 text-sm text-muted">Register free to unlock full profiles and send interests.</p>
            <ButtonLink href="/register" className="mt-6">Register Free</ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
