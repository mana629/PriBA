import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";

const legal = ["Legal Notice", "Privacy Notice", "Cookie Notice", "Accessibility"];
const explore = [
  { label: "Home", to: "/" },
  { label: "Brands", to: "/brands" },
  { label: "Careers", to: "/careers" },
  { label: "News", to: "/news" },
  { label: "Contact us", to: "/contact" },
  { label: "About us", to: "/about" },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 lg:grid-cols-3 lg:px-8">
        <div>
          <Logo />
          <p className="mt-5 max-w-xs text-sm text-muted-foreground">
            © {new Date().getFullYear()} IceCream Co. Crafting indulgent ice cream
            experiences. All rights reserved.
          </p>
        </div>

        <div>
          <h3 className="font-display text-base font-semibold text-foreground">
            Legal Information
          </h3>
          <ul className="mt-4 space-y-2.5">
            {legal.map((l) => (
              <li key={l}>
                <a href="#" className="text-sm text-muted-foreground transition-colors hover:text-accent">
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-base font-semibold text-foreground">Explore</h3>
          <ul className="mt-4 grid grid-cols-2 gap-2.5">
            {explore.map((l) => (
              <li key={l.label}>
                <Link
                  to={l.to}
                  className="text-sm text-muted-foreground transition-colors hover:text-accent"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}