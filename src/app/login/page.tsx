import { AuthShell } from "@/components/auth/AuthShell";
import { LoginForm } from "@/components/auth/LoginForm";

export const metadata = { title: "Login — KalyanMithra" };

export default function LoginPage() {
  return (
    <AuthShell
      title="Login"
      heading="Welcome back"
      text="Login with your mobile number. We will send a one-time code on WhatsApp or SMS."
      image="/images/hd/couple-smile.webp"
    >
      <LoginForm />
    </AuthShell>
  );
}
