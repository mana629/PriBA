import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { PageHeader } from "@/components/PageHeader";
import { Mail, MapPin, Phone } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us — IceCream Co." },
      { name: "description", content: "Get in touch with the IceCream Co. team. We'd love to hear from you." },
      { property: "og:title", content: "Contact Us — IceCream Co." },
      { property: "og:description", content: "Reach the IceCream Co. team." },
    ],
  }),
  component: Contact,
});

function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <SiteLayout>
      <PageHeader
        eyebrow="Contact"
        title="Let's talk"
        subtitle="Questions, partnerships or just a craving for conversation — drop us a line."
      />
      <section className="bg-background py-20">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-2 lg:px-8">
          <div className="space-y-6">
            {[
              { icon: Mail, label: "Email", value: "hello@icecream.co" },
              { icon: Phone, label: "Phone", value: "+1 (800) 555-0199" },
              { icon: MapPin, label: "Head Office", value: "12 Gelato Lane, Sweetville" },
            ].map((c) => (
              <div key={c.label} className="flex items-start gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-secondary text-accent">
                  <c.icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-foreground">{c.label}</p>
                  <p className="text-sm text-muted-foreground">{c.value}</p>
                </div>
              </div>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className="rounded-3xl border border-border bg-card p-7"
          >
            {sent ? (
              <p className="py-10 text-center font-display text-xl text-foreground">
                Thank you! We'll be in touch soon. 🍦
              </p>
            ) : (
              <div className="space-y-4">
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-foreground">Name</label>
                  <input id="name" required className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-ring" />
                </div>
                <div>
                  <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-foreground">Email</label>
                  <input id="email" type="email" required className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-ring" />
                </div>
                <div>
                  <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-foreground">Message</label>
                  <textarea id="message" rows={4} required className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-ring" />
                </div>
                <button type="submit" className="w-full rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.02]">
                  Send message
                </button>
              </div>
            )}
          </form>
        </div>
      </section>
    </SiteLayout>
  );
}