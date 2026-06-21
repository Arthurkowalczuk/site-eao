import Image from "next/image";
import type { ReactNode } from "react";

type PageHeroProps = {
  label: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  aside?: ReactNode;
  compact?: boolean;
};

export default function PageHero({
  label,
  title,
  description,
  image,
  imageAlt,
  imagePosition = "center",
  aside,
  compact = false,
}: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-[var(--color-eao-deep)] text-white">
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover opacity-50"
        style={{ objectPosition: imagePosition }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(6,46,34,.98)_0%,rgba(6,46,34,.88)_48%,rgba(6,46,34,.5)_100%)]"
      />
      <div
        className={`mx-auto grid max-w-7xl gap-8 px-5 sm:px-8 lg:grid-cols-[1fr_auto] lg:items-end ${compact ? "py-12 sm:py-14" : "py-16 sm:py-20"}`}
      >
        <div className="max-w-4xl">
          <p className="text-sm font-extrabold text-[var(--color-eao-soft)]">
            {label}
          </p>
          <h1 className="mt-3 text-4xl font-black leading-[1.08] sm:text-5xl">
            {title}
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-white/80">
            {description}
          </p>
        </div>
        {aside ? <div className="lg:min-w-72">{aside}</div> : null}
      </div>
    </section>
  );
}
