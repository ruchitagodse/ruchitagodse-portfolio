type SectionHeadingProps = {
  number: string;
  label: string;
  title: string;
  description?: string;
};

export function SectionHeading({ number, label, title, description }: SectionHeadingProps) {
  return (
    <div className="mb-10 flex flex-col justify-between gap-5 border-t border-white/15 pt-6 sm:mb-12 lg:flex-row lg:items-end lg:gap-12">
      <div>
        <p className="text-xs uppercase tracking-[0.18em] text-cyan-200">{number} / {label}</p>
        <h2 className="mt-5 text-4xl font-medium tracking-[-0.045em] text-white sm:text-5xl">{title}</h2>
      </div>
      {description && <p className="max-w-sm text-sm leading-7 text-zinc-400">{description}</p>}
    </div>
  );
}
