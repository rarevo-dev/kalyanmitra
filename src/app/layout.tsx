import type { Metadata } from "next";
import { Comfortaa, Playfair_Display, Source_Sans_3, Zilla_Slab } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { ScrollReveal } from "@/components/layout/ScrollReveal";
import { ToastProvider } from "@/components/ui/Toast";

const heading = Zilla_Slab({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-heading",
  display: "swap",
});

const amp = Playfair_Display({
  subsets: ["latin"],
  weight: ["500"],
  style: ["italic"],
  variable: "--font-amp",
  display: "swap",
});

const body = Source_Sans_3({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

/** Number font from the original KalyanMithra site — used only for numbers. */
const numbers = Comfortaa({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-numbers",
  display: "swap",
});

export const metadata: Metadata = {
  title: "KalyanMithra — Two Hearts & One Forever",
  description:
    "KalyanMithra is a premium Indian matrimonial platform with verified profiles, privacy-first matchmaking and personal support for families.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${heading.variable} ${amp.variable} ${body.variable} ${numbers.variable}`}>
      <body>
        <ToastProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          <FloatingActions />
          <ScrollReveal />
        </ToastProvider>
      </body>
    </html>
  );
}
