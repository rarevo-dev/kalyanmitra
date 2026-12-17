import { AuthShell } from "@/components/auth/AuthShell";
import { RegisterForm } from "@/components/auth/RegisterForm";

export const metadata = { title: "Register Free — KalyanMithra" };

export default function RegisterPage() {
  return (
    <AuthShell
      title="Register Free"
      heading="Begin your journey"
      text="Create a free profile in under five minutes — for yourself or for a family member."
      image="/images/hd/couple-garden-walk.webp"
    >
      <RegisterForm />
    </AuthShell>
  );
}
