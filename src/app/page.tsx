import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { GapsSection } from "@/components/Gaps";
import { NarrativeFlow } from "@/components/NarrativeFlow";
import { Evolution } from "@/components/Evolution";
import { MetricsSection } from "@/components/Metrics";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Nav />
      <Hero />
      <GapsSection />
      <NarrativeFlow />
      <Evolution />
      <MetricsSection />
      <Footer />
    </main>
  );
}
