import { createFileRoute } from "@tanstack/react-router";
import { Navigation } from "@/components/site/Navigation";
import { Hero } from "@/components/site/Hero";
import { CapabilityStrip } from "@/components/site/CapabilityStrip";
import { CertificationsStrip } from "@/components/site/CertificationsStrip";
import { Products } from "@/components/site/Products";
import { About } from "@/components/site/About";
import { CallToActionSection } from "@/components/site/CallToActionSection";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";

const title = "IronRoot Ingredients | Specification-Grade Food Ingredients";
const description =
  "IronRoot Ingredients represents specification-grade tomato products, including vegetable and fruit powders, and oils for manufacturers, co-packers, and foodservice.";
const shareImageUrl = "https://ironrootingredients.com/og-image.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "https://ironrootingredients.com/" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: shareImageUrl },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: shareImageUrl },
    ],
    links: [{ rel: "canonical", href: "https://ironrootingredients.com/" }],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="bg-concrete">
      <Navigation />
      <main>
        <Hero />
        <CapabilityStrip />
        <CertificationsStrip />
        <Products />
        <About />
        <CallToActionSection />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
