"use client";

import { Check, ChevronDown } from "lucide-react";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";

type Props = {
  label: string;
  placeholder: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
  icon?: ReactNode;
  className?: string;
};

/** Clean custom dropdown used in the hero profile search. */
export function SelectField({ label, placeholder, options, value, onChange, icon, className = "" }: Props) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const listId = useId();

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={root} className={`relative ${className}`}>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((o) => !o)}
        className="flex h-full w-full items-center gap-2.5 px-4 py-2.5 text-left transition hover:bg-brand-light/60"
      >
        {icon && <span className="shrink-0 text-brand">{icon}</span>}
        <span className="min-w-0 flex-1">
          <span className="block truncate whitespace-nowrap text-[10.5px] font-semibold uppercase tracking-wider text-muted">{label}</span>
          <span className={`block truncate text-sm ${value ? "font-semibold text-ink" : "text-[#9a9a9a]"}`}>
            {value || placeholder}
          </span>
        </span>
        <ChevronDown className={`h-4 w-4 shrink-0 text-muted transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <ul
          id={listId}
          role="listbox"
          aria-label={label}
          className="animate-fade-up absolute left-0 right-0 top-full z-40 mt-1 max-h-64 min-w-[200px] overflow-auto rounded-card border border-line bg-panel py-1 shadow-[0_10px_30px_rgba(41,41,41,0.14)]"
        >
          {options.map((opt) => {
            const selected = opt === value;
            return (
              <li key={opt} role="option" aria-selected={selected}>
                <button
                  type="button"
                  onClick={() => {
                    onChange(opt);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center justify-between px-4 py-2 text-left text-sm transition hover:bg-brand-light ${
                    selected ? "font-semibold text-brand" : "text-ink"
                  }`}
                >
                  {opt}
                  {selected && <Check className="h-4 w-4" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
