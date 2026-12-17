import { Suspense } from "react";
import { JournalView } from "@/components/views/JournalView";

export const metadata = { title: "The Journal — KalyanMithra" };

export default function JournalPage() {
  return (
    <Suspense>
      <JournalView />
    </Suspense>
  );
}
