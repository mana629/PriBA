export function PageHeader({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
}) {
  return (
    <section className="bg-secondary/40 pt-32 pb-16">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-accent">
          {eyebrow}
        </p>
        <h1 className="mt-3 font-display text-4xl font-semibold text-foreground sm:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-base text-muted-foreground">{subtitle}</p>
      </div>
    </section>
  );
}