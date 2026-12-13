import type { ReactNode } from "react";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost";
  external?: boolean;
  className?: string;
};

export function Button({
  href,
  children,
  variant = "primary",
  external,
  className = "",
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-volt";
  const styles =
    variant === "primary"
      ? "bg-volt text-navy hover:bg-white shadow-[0_0_30px_-6px_rgb(198_255_0/0.6)]"
      : "border border-white/20 text-white hover:border-volt hover:text-volt";
  return (
    <a
      href={href}
      className={`${base} ${styles} ${className}`}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-volt">
        {eyebrow}
      </p>
      <h2 className="mt-4 font-display text-2xl leading-tight sm:text-3xl">
        {title}
      </h2>
      {intro && <p className="mt-4 text-slate-brand">{intro}</p>}
    </div>
  );
}
