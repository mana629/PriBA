import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { PageHeader } from "@/components/PageHeader";
import cornetto from "@/assets/brand-cornetto.jpg";
import magnum from "@/assets/brand-magnum.jpg";
import tub from "@/assets/brand-tub.jpg";

export const Route = createFileRoute("/brands")({
  head: () => ({
    meta: [
      { title: "Our Brands — IceCream Co." },
      {
        name: "description",
        content: "Explore the IceCream Co. family of iconic brands — Cornetto, Magnum and artisan tubs.",
      },
      { property: "og:title", content: "Our Brands — IceCream Co." },
      { property: "og:description", content: "Cornetto, Magnum and more." },
    ],
  }),
  component: Brands,
});

const brands = [
  { name: "Cornetto", image: cornetto, text: "Iconic cone, creamy swirl and a chocolate tip." },
  { name: "Magnum", image: magnum, text: "Thick cracking Belgian chocolate over silky vanilla." },
  { name: "Artisan Tubs", image: tub, text: "Small-batch flavours churned slowly for pure indulgence." },
];

function Brands() {
  return (
    <SiteLayout>
      <PageHeader
        eyebrow="Brands"
        title="A family of icons"
        subtitle="Each of our brands has its own personality — but they all share a love for unforgettable taste."
      />
      <section className="bg-background py-20">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 sm:grid-cols-2 lg:grid-cols-3 lg:px-8">
          {brands.map((b) => (
            <article key={b.name} className="rounded-3xl border border-border bg-card p-8 text-center">
              <div className="mx-auto grid h-44 place-items-center">
                <img src={b.image} alt={b.name} width={1024} height={1024} loading="lazy" className="h-44 w-44 object-contain" />
              </div>
              <h2 className="mt-4 font-display text-2xl font-semibold text-foreground">{b.name}</h2>
              <p className="mt-3 text-sm text-muted-foreground">{b.text}</p>
            </article>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}