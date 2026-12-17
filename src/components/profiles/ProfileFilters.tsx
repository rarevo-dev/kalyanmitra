"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import { SelectField } from "@/components/ui/SelectField";
import { searchOptions } from "@/data/home";

const fields = [
  { key: "age", label: "Age", placeholder: "Any age", options: searchOptions.age },
  { key: "religion", label: "Religion", placeholder: "Any religion", options: searchOptions.religion },
  { key: "community", label: "Community", placeholder: "Any community", options: searchOptions.community },
  { key: "location", label: "Location", placeholder: "Anywhere", options: searchOptions.location },
] as const;

/** Filter panel: a sidebar on desktop, a slide-up sheet on phones. Filters live in the URL. */
export function ProfileFilters({ count }: { count: number }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const set = (key: string, value: string) => {
    const next = new URLSearchParams(params.toString());
    if (value) next.set(key, value);
    else next.delete(key);
    router.replace(`${pathname}?${next.toString()}`, { scroll: false });
  };

  const active = fields.filter((f) => params.get(f.key));
  const clear = () => {
    const next = new URLSearchParams();
    const type = params.get("type");
    if (type) next.set("type", type);
    router.replace(`${pathname}${next.size ? `?${next}` : ""}`, { scroll: false });
  };

  const panel = (
    <div className="space-y-3">
      {fields.map((f) => (
        <SelectField
          key={f.key}
          label={f.label}
          placeholder={f.placeholder}
          options={[...f.options]}
          value={params.get(f.key) ?? ""}
          onChange={(v) => set(f.key, v)}
          className="rounded-card border border-line bg-panel"
        />
      ))}
      {active.length > 0 && (
        <button onClick={clear} className="label-caps mt-2 flex items-center gap-1.5 text-brand hover:text-gold">
          <X className="h-3.5 w-3.5" /> Clear filters
        </button>
      )}
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:block">
        <div className="sticky top-32">
          <p className="label-caps mb-4 flex items-center gap-2 text-gold">
            <SlidersHorizontal className="h-4 w-4" /> Refine your search
          </p>
          {panel}
        </div>
      </aside>

      {/* Mobile trigger */}
      <button
        onClick={() => setOpen(true)}
        className="label-caps mb-6 flex w-full items-center justify-center gap-2 rounded-card border border-brand bg-panel py-3 text-brand lg:hidden"
      >
        <SlidersHorizontal className="h-4 w-4" /> Filters{active.length ? ` (${active.length})` : ""}
      </button>

      {open && (
        <div className="fixed inset-0 z-[60] lg:hidden" role="dialog" aria-modal="true" aria-label="Filters">
          <button aria-label="Close filters" className="absolute inset-0 bg-night/50" onClick={() => setOpen(false)} />
          <div className="animate-fade-up absolute inset-x-0 bottom-0 max-h-[85dvh] overflow-y-auto rounded-t-[14px] bg-canvas p-5 pb-8">
            <div className="mb-5 flex items-center justify-between">
              <p className="title-serif text-[22px] text-ink">Filters</p>
              <button onClick={() => setOpen(false)} aria-label="Close" className="p-1 text-ink">
                <X className="h-5 w-5" />
              </button>
            </div>
            {panel}
            <button
              onClick={() => setOpen(false)}
              className="label-caps mt-6 w-full rounded-card bg-brand py-3.5 text-white"
            >
              Show <span className="font-num">{count}</span> {count === 1 ? "match" : "matches"}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
