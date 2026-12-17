"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  label: string;
  /** Tailwind gap class between slides */
  gap?: string;
  /** Vertical position of the arrows, e.g. "top-[38%]" to center on images */
  arrowTop?: string;
};

/**
 * Horizontal carousel: native scroll-snap (swipeable on touch),
 * with prev/next arrows on desktop that appear only when there is more to see.
 * Slides should carry `snap-start shrink-0` and a fixed width.
 */
export function Carousel({ children, label, gap = "gap-5", arrowTop = "top-1/2" }: Props) {
  const track = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    update();
    const el = track.current;
    if (!el) return;
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [update]);

  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  const arrow =
    "absolute z-10 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-panel text-ink shadow-[0_2px_10px_rgba(0,0,0,0.12)] transition hover:bg-brand hover:text-white md:flex";

  return (
    <div className="relative">
      <div
        ref={track}
        onScroll={update}
        role="region"
        aria-label={label}
        tabIndex={0}
        className={`no-scrollbar -mx-5 flex snap-x snap-mandatory scroll-px-5 overflow-x-auto px-5 pb-3 pt-1 outline-none md:mx-0 md:scroll-px-0 md:px-0 ${gap}`}
      >
        {children}
      </div>
      {canPrev && (
        <button aria-label={`Previous ${label}`} onClick={() => scroll(-1)} className={`${arrow} -left-4 ${arrowTop}`}>
          <ChevronLeft className="h-4 w-4" />
        </button>
      )}
      {canNext && (
        <button aria-label={`Next ${label}`} onClick={() => scroll(1)} className={`${arrow} -right-4 ${arrowTop}`}>
          <ChevronRight className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
