import { ComingSoon } from "@/components/ui/ComingSoon";

const titles: Record<string, string> = {
  login: "Login",
  register: "Register Free",
  privacy: "Privacy Policy",
  membership: "Membership Plans",
};

const notes: Record<string, string> = {
  login: "Secure login with WhatsApp / SMS OTP is coming in Phase 2.",
  register: "Free registration with mobile OTP verification is coming in Phase 2.",
};

function toTitle(slug: string) {
  return slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

export function generateStaticParams() {
  return ["privacy", "terms", "membership", "faq", "careers"].map((s) => ({ slug: [s] }));
}

export default async function PlaceholderPage({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  const root = slug[0];
  const last = slug[slug.length - 1];
  const title = slug.length > 1 ? toTitle(last) : titles[root] ?? toTitle(root);
  return <ComingSoon title={title} note={notes[root]} />;
}
