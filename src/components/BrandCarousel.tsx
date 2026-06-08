import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import cornetto from "@/assets/brand-cornetto.jpg";
import magnum from "@/assets/brand-magnum.jpg";
import tub from "@/assets/brand-tub.jpg";

const brands = [
  {
    name: "Cornetto",
    image: cornetto,
    text: "Cornetto has delighted ice cream lovers worldwide with its iconic combination of creamy ice cream, a crunchy cone, and a chocolate tip. Originating as the classic combination of vanilla and chocolate, this handheld ice cream has become a global bestseller.",
  },
  {
    name: "Magnum",
    image: magnum,
    text: "Magnum is the pleasure-seeker's choice — thick cracking Belgian chocolate wrapped around silky vanilla bean ice cream. A truly indulgent experience designed for moments of pure, unapologetic delight.",
  },
  {
    name: "Artisan Tubs",
    image: tub,
    text: "Our artisan tubs bring the parlour home, with small-batch flavours churned slowly for an irresistibly creamy texture. From classic strawberry to rich vanilla bean — scoop after scoop of joy.",
  },
];

export function BrandCarousel() {
  const [i, setI] = useState(0);
  const active = brands[i];
  const go = (dir: number) => setI((p) => (p + dir + brands.length) % brands.length);

  return (
    <section id="brands" className="bg-background py-20 lg:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 lg:grid-cols-2 lg:px-8">
        <div className="relative flex justify-center">
          <div className="absolute h-72 w-72 rounded-[42%_58%_55%_45%/55%_45%_55%_45%] bg-gold/40 blur-xl" />
          <img
            key={active.image}
            src={active.image}
            alt={active.name}
            width={1024}
            height={1024}
            loading="lazy"
            className="relative z-10 h-80 w-80 animate-in fade-in object-contain duration-500"
          />
        </div>

        <div>
          <h2 className="font-display text-3xl font-semibold text-foreground sm:text-4xl">
            {active.name}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground">{active.text}</p>

          <div className="mt-8 flex items-center gap-5">
            <button
              onClick={() => go(-1)}
              aria-label="Previous brand"
              className="grid h-11 w-11 place-items-center rounded-full border border-border text-foreground transition-colors hover:bg-secondary"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <div className="flex gap-2">
              {brands.map((b, idx) => (
                <button
                  key={b.name}
                  aria-label={`Show ${b.name}`}
                  onClick={() => setI(idx)}
                  className={`h-2 rounded-full transition-all ${
                    idx === i ? "w-6 bg-brand-pink" : "w-2 bg-border"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={() => go(1)}
              aria-label="Next brand"
              className="grid h-11 w-11 place-items-center rounded-full border border-border text-foreground transition-colors hover:bg-secondary"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}