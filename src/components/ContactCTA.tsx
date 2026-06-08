import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

export function ContactCTA() {
  return (
    <section className="relative overflow-hidden bg-secondary/50">
      <svg
        className="absolute inset-x-0 top-0 h-24 w-full text-gold"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          fill="currentColor"
          d="M0,64 C240,120 480,0 720,32 C960,64 1200,120 1440,48 L1440,0 L0,0 Z"
        />
      </svg>

      <div className="relative mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <h2 className="font-display text-4xl font-semibold text-foreground sm:text-5xl">
          Contact <span className="italic">us</span>
        </h2>
        <p className="mt-4 max-w-md text-muted-foreground">
          Get in touch with the IceCream Co. team — we'd love to hear from you.
        </p>
        <Link
          to="/contact"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.03]"
        >
          Contact Us <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}