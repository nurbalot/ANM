type SectionHeadingProps = {
  kicker?: string;
  title: string;
  description?: string;
};

export function SectionHeading({ kicker, title, description }: SectionHeadingProps) {
  return (
    <div className="mb-6 max-w-3xl">
      {kicker ? <p className="text-sm font-black uppercase text-pink">{kicker}</p> : null}
      <h2 className="mt-2 font-display text-3xl font-extrabold leading-tight text-text sm:text-4xl">{title}</h2>
      {description ? <p className="mt-3 text-base leading-7 text-text-muted">{description}</p> : null}
    </div>
  );
}
