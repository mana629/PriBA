import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { PageHeader } from "@/components/PageHeader";

export const Route = createFileRoute("/careers")({
  head: () => ({
    meta: [
      { title: "Careers — IceCream Co." },
      { name: "description", content: "Join the IceCream Co. team and help us spread joy, one scoop at a time." },
      { property: "og:title", content: "Careers — IceCream Co." },
      { property: "og:description", content: "Build your career with IceCream Co." },
    ],
  }),
  component: Careers,
});

const roles = [
  { title: "Flavour Scientist", loc: "R&D · Full-time" },
  { title: "Brand Marketing Manager", loc: "Marketing · Full-time" },
  { title: "Supply Chain Analyst", loc: "Operations · Full-time" },
  { title: "Retail Experience Lead", loc: "Sales · Full-time" },
];

function Careers() {
  return (
    <SiteLayout>
      <PageHeader
        eyebrow="Careers"
        title="Grow with us"
        subtitle="We're always looking for passionate people who believe work should be as delightful as our ice cream."
      />
      <section className="bg-background py-20">
        <div className="mx-auto max-w-3xl px-5 lg:px-8">
          <div className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
            {roles.map((r) => (
              <div key={r.title} className="flex items-center justify-between gap-4 p-6">
                <div>
                  <h3 className="font-display text-lg font-semibold text-foreground">{r.title}</h3>
                  <p className="text-sm text-muted-foreground">{r.loc}</p>
                </div>
                <span className="rounded-full bg-secondary px-4 py-2 text-sm font-medium text-foreground">
                  Apply
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}