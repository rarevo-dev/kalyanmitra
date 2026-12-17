import Image from "next/image";
import type { ReactNode } from "react";
import { BadgeCheck, Lock, ShieldCheck } from "lucide-react";
import { Container, FloralMark, PageHero } from "@/components/ui/Section";
import { pageHeroImages } from "@/data/home";

/** Shared layout for Login and Register: framed photo with promises + form card. */
export function AuthShell({
  title,
  heading,
  text,
  image,
  children,
}: {
  title: string;
  heading: string;
  text: string;
  image: string;
  children: ReactNode;
}) {
  return (
    <>
      <PageHero title={title} crumbs={[{ label: "Home", href: "/home" }, { label: title }]} image={pageHeroImages.generic} />
      <section className="py-12 md:py-20">
        <Container className="grid items-stretch gap-8 lg:grid-cols-[1fr_1.05fr] lg:gap-12">
          <div className="frame relative hidden min-h-[560px] lg:block">
            <div className="relative h-full w-full overflow-hidden bg-sand">
              <Image src={image} alt="" fill sizes="45vw" quality={90} className="object-cover object-[50%_30%]" />
              <div className="absolute inset-0 bg-gradient-to-t from-night/80 via-night/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-8 text-white">
                <FloralMark className="h-8 w-16 text-white/80" />
                <p className="title-serif mt-3 text-[28px]">Where forever begins</p>
                <ul className="mt-4 space-y-2 text-[13px] text-white/85">
                  <li className="flex items-center gap-2"><BadgeCheck className="h-4 w-4 text-gold" /> Every profile verified by our team</li>
                  <li className="flex items-center gap-2"><Lock className="h-4 w-4 text-gold" /> Photos shared only with your permission</li>
                  <li className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-gold" /> Your number is never shown publicly</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="frame !p-6 sm:!p-10">
            <h2 className="title-serif text-[28px] text-ink md:text-[34px]">{heading}</h2>
            <p className="mt-2 text-[14px] leading-6 text-muted">{text}</p>
            <div className="mt-8">{children}</div>
          </div>
        </Container>
      </section>
    </>
  );
}
