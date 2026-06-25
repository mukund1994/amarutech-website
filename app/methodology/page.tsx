import type { Metadata } from "next";
import { FadeIn } from "@/components/animations";
import { methodology } from "@/data/content";

export const metadata: Metadata = {
  title: "Methodology",
  description:
    "AmaruTech methodology for recon, threat modelling, attack surface analysis, manual testing, verification, reporting and retesting."
};

export default function MethodologyPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-slate-950 px-5 py-24 sm:px-6 sm:py-32 lg:px-8">
        <div className="surface-grid absolute inset-0 opacity-30" aria-hidden="true" />
        <FadeIn className="relative mx-auto max-w-7xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sky-300">
            Methodology
          </p>
          <h1 className="mt-6 max-w-4xl text-4xl font-semibold tracking-tight text-white sm:text-6xl">
            A clear path from attack surface to verified remediation
          </h1>
          <p className="mt-7 max-w-3xl text-lg leading-8 text-slate-300">
            The process is designed to stay rigorous without becoming rigid. Each phase builds
            context, validates risk and gives teams practical remediation direction.
          </p>
        </FadeIn>
      </section>

      <section className="bg-slate-50 px-5 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="relative">
            <div className="timeline-line absolute left-5 top-0 hidden h-full w-px sm:block" />
            <div className="space-y-6">
              {methodology.map((step, index) => (
                <FadeIn key={step.title} delay={index * 0.04}>
                  <article className="relative grid gap-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-soft sm:grid-cols-[3rem_1fr] sm:p-8">
                    <div className="grid size-11 place-items-center rounded-xl border border-sky-100 bg-sky-50 text-sky-600">
                      <step.icon size={21} />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                          Phase {index + 1}
                        </span>
                        <h2 className="text-xl font-semibold text-slate-950">{step.title}</h2>
                      </div>
                      <p className="mt-4 text-sm leading-7 text-slate-600">{step.body}</p>
                    </div>
                  </article>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
