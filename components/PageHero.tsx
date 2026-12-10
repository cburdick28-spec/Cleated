type Props = { title: string; children?: React.ReactNode };

// Shared top band for inner pages, so every page opens the same way.
export default function PageHero({ title, children }: Props) {
  return (
    <section className="stage on-dark text-chalk">
      <div className="mx-auto max-w-6xl px-5 pb-12 pt-12 md:pb-16 md:pt-16">
        <h1 className="display text-6xl md:text-8xl">{title}</h1>
        {children && <div className="mt-5 max-w-2xl text-xl text-chalk/85">{children}</div>}
      </div>
      <div className="stage-turf h-3" aria-hidden="true" />
    </section>
  );
}
