import heroVideo from "@/assets/hero-icecream.mp4.asset.json";

export function Hero() {
  return (
    <section className="relative h-[88vh] min-h-[560px] w-full overflow-hidden">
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
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/55" />

      <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col items-start justify-end px-5 pb-20 lg:px-8">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-white/90">
          The Magnum Ice Cream Company
        </p>
        <h1 className="max-w-3xl font-display text-4xl font-medium leading-[1.05] text-white drop-shadow-sm sm:text-6xl">
          Life tastes better <span className="italic">with ice cream.</span>
        </h1>
        <p className="mt-5 max-w-xl text-base text-white/90 sm:text-lg">
          Home to some of the world's most iconic and loved ice cream brands —
          delivering indulgent moments to millions.
        </p>
      </div>
    </section>
  );
}