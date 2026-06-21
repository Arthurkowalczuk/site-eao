import Link from "next/link";
import type { ReactNode } from "react";

const variants = {
  primary:
    "bg-[var(--color-eao-forest)] text-white hover:bg-[var(--color-eao-leaf)]",
  secondary:
    "border border-[var(--color-eao-forest)] bg-white text-[var(--color-eao-forest)] hover:bg-[var(--color-canvas)]",
  subtle:
    "px-0 text-[var(--color-eao-forest)] hover:text-[var(--color-eao-leaf)]",
};

export default function ActionLink({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: ReactNode;
  variant?: keyof typeof variants;
}) {
  return (
    <Link
      href={href}
      className={`inline-flex min-h-12 items-center justify-center rounded-lg px-5 text-sm font-extrabold transition duration-200 active:scale-[.98] ${variants[variant]}`}
    >
      {children}
    </Link>
  );
}
