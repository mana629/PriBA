import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { Hero } from "@/components/Hero";
import { BrandCarousel } from "@/components/BrandCarousel";
import { ContactCTA } from "@/components/ContactCTA";
import missionCones from "@/assets/mission-cones.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "IceCream Co. — Life Tastes Better With Ice Cream" },
      {
        name: "description",
        content:
          "IceCream Co. is home to the world's most iconic ice cream brands, delivering indulgent moments to millions.",
      },
      { property: "og:title", content: "IceCream Co. — Premium Ice Cream" },
      {
        property: "og:description",
        content: "Home to iconic ice cream brands including Cornetto, Magnum and more.",
      },
      { property: "og:image", content: missionCones },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <SiteLayout>
      <Hero />

      <section className="bg-background py-20 lg:py-24">
        <div className="mx-auto max-w-3xl px-5 text-center lg:px-8">
          <p className="font-display text-2xl leading-relaxed text-foreground sm:text-[28px]">
            Welcome to <span className="italic">IceCream Co.</span>, a proud part of
            the Magnum Ice Cream Company.
          </p>
          <p className="mt-6 text-base leading-relaxed text-muted-foreground">
            We are home to some of the world's most iconic and loved ice cream
            brands — including{" "}
            <span className="font-semibold text-foreground">Magnum, Cornetto</span>{" "}
            and many more, delivering indulgent ice cream experiences to consumers
            everywhere.
          </p>
        </div>
      </section>

      <section className="bg-background pb-20 lg:pb-28">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-2 lg:px-8">
          <div>
            <h2 className="font-display text-4xl font-semibold text-foreground sm:text-5xl">
              Our <span className="italic">mission</span>
            </h2>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground">
              At IceCream Co., we take pleasure seriously — because life tastes
              better with ice cream.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Crafting extraordinary experiences that turn ordinary moments into
              lasting memories is at the heart of what we do.
            </p>
          </div>
          <div className="overflow-hidden rounded-3xl">
            <img
              src={missionCones}
              alt="Ice cream cones on a turquoise surface"
              width={1024}
              height={1024}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      <BrandCarousel />
      <ContactCTA />
    </SiteLayout>
  );
}
