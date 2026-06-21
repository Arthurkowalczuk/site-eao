export default function SectionIntro({
  title,
  description,
  label,
}: {
  title: string;
  description?: string;
  label?: string;
}) {
  return (
    <div className="max-w-3xl">
      {label ? (
        <p className="text-sm font-extrabold text-[var(--color-eao-leaf)]">
          {label}
        </p>
      ) : null}
      <h2 className="mt-2 text-3xl font-black leading-tight text-[var(--color-ink)] sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 max-w-[70ch] text-base leading-8 text-[var(--color-muted-ink)]">
          {description}
        </p>
      ) : null}
    </div>
  );
}
