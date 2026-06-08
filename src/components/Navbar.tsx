import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Search, Menu, X } from "lucide-react";
import { Logo } from "./Logo";

const links = [
  { label: "About us", to: "/about" },
  { label: "Brands", to: "/brands" },
  { label: "Careers", to: "/careers" },
  { label: "News", to: "/news" },
  { label: "Contact us", to: "/contact" },
] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "border-b border-border/70 bg-background/85 shadow-[0_8px_30px_-18px_rgba(60,30,20,0.4)] backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-20 max-w-[1600px] items-center justify-between gap-6 px-5 lg:px-8">
        <Logo />

        <div className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="group relative rounded-full px-4 py-2 text-sm font-medium text-foreground/75 transition-colors hover:text-foreground"
              activeProps={{ className: "text-foreground" }}
            >
              <span className="relative z-10">{l.label}</span>
              <span className="absolute inset-x-4 bottom-1.5 h-px origin-center scale-x-0 bg-[var(--gold)] transition-transform duration-300 group-hover:scale-x-100" />
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2 rounded-full border border-border bg-card/70 px-4 py-2 shadow-sm backdrop-blur md:flex">
            <input
              type="search"
              placeholder="Search"
              aria-label="Search"
              className="w-24 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            />
            <Search className="h-4 w-4 text-accent" />
          </div>
          <button
            className="grid h-11 w-11 place-items-center rounded-full border border-border bg-card/70 text-foreground backdrop-blur lg:hidden"
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-border bg-background/95 px-5 py-4 backdrop-blur-xl lg:hidden">
          <div className="flex flex-col gap-1">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3 text-sm font-medium text-foreground/80 hover:bg-secondary"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}