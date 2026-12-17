import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/ui/ContactForm";
import { Container, PageHero } from "@/components/ui/Section";
import { pageHeroImages } from "@/data/home";

export const metadata = { title: "Contact — KalyanMithra" };

const info = [
  { Icon: Phone, label: "Call us", value: "+91 90000 00000" },
  { Icon: Mail, label: "Write to us", value: "hello@kalyanmithra.example" },
  { Icon: MapPin, label: "Visit us", value: "MG Road, Kochi, Kerala 682016" },
  { Icon: Clock, label: "Hours", value: "Mon – Sat, 9:30 am – 7:00 pm" },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Contact Us"
        crumbs={[{ label: "Home", href: "/home" }, { label: "Contact" }]}
        image={pageHeroImages.contact}
        subtitle="Our team is happy to help you and your family."
      />
      <section className="py-16 md:py-24">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div>
            <p className="label-caps text-gold">Get in touch</p>
            <h2 className="title-serif mt-3 text-[30px] text-ink md:text-[38px]">We would love to hear from you</h2>
            <p className="mt-4 text-[14px] leading-7 text-muted">
              Questions about membership, Assist or your profile? Send us a message and an advisor will call you back within one working day.
            </p>
            <ul className="mt-8 space-y-5">
              {info.map(({ Icon, label, value }) => (
                <li key={label} className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/60 text-brand">
                    <Icon className="h-4 w-4" strokeWidth={1.5} />
                  </span>
                  <span>
                    <span className="label-caps block text-muted">{label}</span>
                    <span className="mt-1 block text-[15px] text-ink">{value}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <ContactForm />
        </Container>
      </section>
    </>
  );
}
