import type { ReactNode } from "react";
import { FadeIn } from "@/components/animations";

type SectionProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
};

export function Section({ eyebrow, title, description, children, className = "" }: SectionProps) {
  return (
    <section className={`bg-slate-50 py-24 sm:py-32 ${className}`}>
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <FadeIn className="max-w-3xl">
          {eyebrow ? (
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sky-600">
              {eyebrow}
            </p>
          ) : null}
          <h2 className="mt-5 text-3xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
            {title}
          </h2>
          {description ? (
            <p className="mt-6 text-base leading-8 text-slate-600 sm:text-lg">{description}</p>
          ) : null}
        </FadeIn>
        <div className="mt-14">{children}</div>
      </div>
    </section>
  );
}
