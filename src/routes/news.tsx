import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { PageHeader } from "@/components/PageHeader";

export const Route = createFileRoute("/news")({
  head: () => ({
    meta: [
      { title: "News — IceCream Co." },
      { name: "description", content: "The latest stories, launches and announcements from IceCream Co." },
      { property: "og:title", content: "News — IceCream Co." },
      { property: "og:description", content: "Latest from IceCream Co." },
    ],
  }),
  component: News,
});

const posts = [
  { date: "May 2026", title: "Cornetto launches limited-edition pistachio swirl", tag: "Product" },
  { date: "Apr 2026", title: "IceCream Co. pledges 100% recyclable packaging by 2027", tag: "Sustainability" },
  { date: "Mar 2026", title: "Magnum opens its first immersive pleasure store", tag: "Retail" },
];

function News() {
  return (
    <SiteLayout>
      <PageHeader
        eyebrow="Newsroom"
        title="What's happening"
        subtitle="Fresh from the freezer — our newest launches, partnerships and milestones."
      />
      <section className="bg-background py-20">
        <div className="mx-auto grid max-w-5xl gap-6 px-5 lg:px-8">
          {posts.map((p) => (
            <article key={p.title} className="rounded-2xl border border-border bg-card p-7">
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <span className="rounded-full bg-secondary px-3 py-1 font-medium text-foreground">{p.tag}</span>
                <span>{p.date}</span>
              </div>
              <h2 className="mt-4 font-display text-2xl font-semibold text-foreground">{p.title}</h2>
            </article>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}