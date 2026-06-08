import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { PageHeader } from "@/components/PageHeader";
import missionCones from "@/assets/mission-cones.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — IceCream Co." },
      {
        name: "description",
        content:
          "Learn the story behind IceCream Co. — our heritage, our people and our pledge to make life sweeter.",
      },
      { property: "og:title", content: "About Us — IceCream Co." },
      { property: "og:description", content: "The story behind IceCream Co." },
    ],
  }),
  component: About,
});

const values = [
  { title: "Heritage", text: "Decades of craftsmanship behind every scoop and swirl." },
  { title: "Quality", text: "Only the finest ingredients make it into our recipes." },
  { title: "Sustainability", text: "Caring for the planet that grows our flavours." },
];

function About() {
  return (
    <SiteLayout>
      <PageHeader
        eyebrow="Our Story"
        title="Making the world a little sweeter"
        subtitle="From a single parlour to a family of beloved brands, IceCream Co. exists to turn everyday moments into joyful memories."
      />
      <section className="bg-background py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-2 lg:px-8">
          <div className="overflow-hidden rounded-3xl">
            <img src={missionCones} alt="Our ice cream" width={1024} height={1024} loading="lazy" className="h-full w-full object-cover" />
          </div>
          <div>
            <h2 className="font-display text-3xl font-semibold text-foreground">A passion for pleasure</h2>
            <p className="mt-5 text-muted-foreground">
              We believe ice cream is more than a treat — it's a tiny celebration. That belief drives
              everything from our recipes to the smiles we create.
            </p>
            <p className="mt-4 text-muted-foreground">
              Today our brands are enjoyed by millions, but our purpose remains beautifully simple:
              spread joy, one scoop at a time.
            </p>
          </div>
        </div>
        <div className="mx-auto mt-16 grid max-w-6xl gap-6 px-5 sm:grid-cols-3 lg:px-8">
          {values.map((v) => (
            <div key={v.title} className="rounded-2xl border border-border bg-card p-7">
              <h3 className="font-display text-xl font-semibold text-foreground">{v.title}</h3>
              <p className="mt-3 text-sm text-muted-foreground">{v.text}</p>
            </div>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}