import heroVideo from "@/assets/hero-icecream.mp4.asset.json";

export function Hero() {
  return (
    <section className="bg-background px-3 pt-24 sm:px-5 lg:px-8">
      <div className="relative mx-auto h-[78vh] min-h-[520px] w-full max-w-[1600px] overflow-hidden rounded-[1.75rem] shadow-[0_30px_80px_-30px_rgba(60,30,20,0.45)] sm:rounded-[2.5rem]">
        <video
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
        >
          <source src={heroVideo.url} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-tr from-black/65 via-black/25 to-transparent" />
        <div className="pointer-events-none absolute inset-0 rounded-[1.75rem] ring-1 ring-inset ring-white/15 sm:rounded-[2.5rem]" />

        <div className="relative z-10 flex h-full flex-col items-start justify-end p-6 sm:p-12 lg:p-16">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.25em] text-white backdrop-blur-sm">
            The Magnum Ice Cream Company
          </span>
          <h1 className="max-w-3xl font-display text-4xl font-medium leading-[1.04] text-white drop-shadow-md sm:text-6xl lg:text-7xl">
            Life tastes better <span className="italic text-[var(--gold)]">with ice cream.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg">
            Home to some of the world's most iconic and loved ice cream brands —
            delivering indulgent moments to millions.
          </p>
        </div>
      </div>
    </section>
  );
}