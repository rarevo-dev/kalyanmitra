"use client";

import { useState } from "react";
import { Heart } from "lucide-react";
import { useToast } from "@/components/ui/Toast";

export function InterestButton({ id, className = "" }: { id: string; className?: string }) {
  const toast = useToast();
  const [sent, setSent] = useState(false);
  return (
    <button
      onClick={() => {
        setSent(true);
        toast(`Interest saved for ${id}. Log in or register to send it.`);
      }}
      className={`flex items-center justify-center gap-1.5 rounded-card font-semibold text-white transition ${
        sent ? "bg-gold" : "bg-brand hover:bg-brand-dark"
      } ${className}`}
    >
      <Heart className={`h-4 w-4 ${sent ? "fill-current" : ""}`} />
      {sent ? "Interested" : "Send Interest"}
    </button>
  );
}
