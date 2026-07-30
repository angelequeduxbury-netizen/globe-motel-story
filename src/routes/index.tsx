import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/SiteHeader";
import { Hero } from "@/components/site/Hero";
import { Story } from "@/components/site/Story";
import { Rooms } from "@/components/site/Rooms";
import { GlobeSection } from "@/components/site/GlobeSection";
import { Bakersfield } from "@/components/site/Bakersfield";
import { ThenNow } from "@/components/site/ThenNow";
import { SiteFooter } from "@/components/site/SiteFooter";

const title = "Globe Motel — A Bakersfield Original on South Union Avenue";
const description =
  "An independent roadside motel at 1701 S Union Ave, Bakersfield. Vintage sign, honest rooms, kitchenettes, free parking, 24-hour front desk.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        <Hero />
        <Story />
        <Rooms />
        <GlobeSection />
        <ThenNow />
        <Bakersfield />
      </main>
      <SiteFooter />
    </div>
  );
}
