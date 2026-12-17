import type { ReactNode } from "react";
import { FramedImage } from "@/components/ui/Section";

/**
 * Framed photo overlapping a soft sand panel — the "Venue Selection" layout from the reference.
 * Alternates sides with `flip`.
 */
export function FeatureBlock({
  image,
  position,
  flip = false,
  priority,
  children,
}: {
  image: string;
  position?: string;
  flip?: boolean;
  priority?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="relative grid items-center md:grid-cols-12">
      <div
        className={`relative z-10 md:row-start-1 ${
          flip ? "md:col-span-6 md:col-start-7" : "md:col-span-6 md:col-start-1"
        }`}
      >
        <FramedImage src={image} position={position} priority={priority} className="aspect-[4/3] md:aspect-[3/2.2]" />
      </div>
      <div
        className={`-mt-10 bg-sand px-6 pb-9 pt-16 md:row-start-1 md:mt-24 md:py-12 lg:py-14 ${
          flip
            ? "md:col-span-7 md:col-start-1 md:pl-12 md:pr-[calc(100%/7+2rem)] lg:pl-14"
            : "md:col-span-7 md:col-start-6 md:pl-[calc(100%/7+2rem)] md:pr-12 lg:pr-14"
        }`}
      >
        {children}
      </div>
    </div>
  );
}
