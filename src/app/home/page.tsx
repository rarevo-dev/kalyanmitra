import { HomeHero } from "@/components/home/HomeHero";
import {
  AppBand,
  CtaBanner,
  ExploreCategories,
  HowItWorks,
  InstagramStrip,
  JournalPreview,
  KalyanAssist,
  Services,
  StoriesShowcase,
  Welcome,
} from "@/components/home/HomeSections";

// Profiles are intentionally NOT on the home page — they live on /profiles.
export default function HomePage() {
  return (
    <>
      <HomeHero />
      <Welcome />
      <Services />
      <HowItWorks />
      <ExploreCategories />
      <StoriesShowcase />
      <KalyanAssist />
      <JournalPreview />
      <AppBand />
      <CtaBanner />
      <InstagramStrip />
    </>
  );
}
