import { WelcomeSlider } from "@/components/welcome/WelcomeSlider";
import { Container, SectionTitle, ButtonLink } from "@/components/ui/Section";
import { plans } from "@/data/home";

export default function WelcomePage() {
  return (
    <>
      <WelcomeSlider />
      <section className="py-16 md:py-24">
        <Container className="text-center">
          <SectionTitle
            eyebrow="How KalyanMithra works"
            title={<>Browse free <span className="amp text-brand">&amp;</span> unlock with a plan</>}
            text="Register free and browse verified profiles. When you find someone special, a plan reveals their name, clear photos and phone number."
          />
          <div className="mx-auto mt-12 grid max-w-4xl gap-4 sm:grid-cols-3">
            {plans.map((p) => (
              <div key={p.id} className="frame !p-6">
                <p className="label-caps text-gold">{p.label}</p>
                <p className="font-num mt-2 text-[32px] text-brand">₹{p.price.toLocaleString("en-IN")}</p>
                <p className="mt-1 text-[13px] text-muted">{p.views ? `${p.views} full profiles` : "Unlimited profiles"}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/register">Register free</ButtonLink>
            <ButtonLink href="/home" variant="outline">Explore the site</ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
