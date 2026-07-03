import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/marketing/hero";
import { FeatureGrid } from "@/components/marketing/feature-grid";
import { LostFoundSpotlight } from "@/components/marketing/lost-found-spotlight";
import { PetProfilePreview } from "@/components/marketing/pet-profile-preview";
import { StatsBand } from "@/components/marketing/stats-band";
import { Testimonials } from "@/components/marketing/testimonials";
import { FinalCta } from "@/components/marketing/final-cta";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <FeatureGrid />
        <LostFoundSpotlight />
        <PetProfilePreview />
        <StatsBand />
        <Testimonials />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
