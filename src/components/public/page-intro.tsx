interface PageIntroProps {
  eyebrow: string;
  title: string;
  description: string;
}

export function PageIntro({ eyebrow, title, description }: PageIntroProps) {
  return (
    <section className="border-b border-border bg-muted/30 py-16 lg:py-24">
      <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
        <span className="text-xs uppercase tracking-[0.22em] text-primary font-semibold block mb-4">
          {eyebrow}
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.04]">
          {title}
        </h1>
        <p className="mt-5 text-sm sm:text-base text-muted-foreground leading-relaxed max-w-2xl">
          {description}
        </p>
      </div>
    </section>
  );
}
