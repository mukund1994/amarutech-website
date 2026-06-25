import type { Metadata } from "next";
import { ExternalLink } from "lucide-react";
import { FadeIn } from "@/components/animations";
import { Card } from "@/components/card";
import { Section } from "@/components/section";
import { researchItems } from "@/data/content";

export const metadata: Metadata = {
  title: "Research",
  description:
    "Security research, responsible disclosure, bug bounty experience, technical articles, open source projects and future publications from AmaruTech."
};

const sections = [
  {
    title: "Technical Articles",
    body: "Long-form technical write-ups are planned for future publication.",
    status: "Coming Soon"
  },
  {
    title: "Open Source Projects",
    body: "Tools and research utilities will be published when they are ready for public use.",
    status: "Coming Soon"
  },
  {
    title: "Future Publications",
    body: "Research notes, advisories and vulnerability analysis will appear here over time.",
    status: "Coming Soon"
  }
];

export default function ResearchPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-slate-950 px-5 py-24 sm:px-6 sm:py-32 lg:px-8">
        <div className="surface-grid absolute inset-0 opacity-30" aria-hidden="true" />
        <FadeIn className="relative mx-auto max-w-7xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sky-300">Research</p>
          <h1 className="mt-6 max-w-4xl text-4xl font-semibold tracking-tight text-white sm:text-6xl">
            Security research with practical application
          </h1>
          <p className="mt-7 max-w-3xl text-lg leading-8 text-slate-300">
            Research at AmaruTech supports better assessments, clearer reporting and responsible
            communication of vulnerabilities.
          </p>
        </FadeIn>
      </section>

      <Section
        title="Research areas"
        description="A professional research practice spanning vulnerability discovery, responsible disclosure and technical publication."
      >
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {researchItems.map((item, index) => (
            <FadeIn key={item.title} delay={index * 0.04}>
              <Card title={item.title} icon={item.icon}>
                <p>{item.body}</p>
              </Card>
            </FadeIn>
          ))}
        </div>
      </Section>

      <section className="bg-white px-5 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <FadeIn>
            <h2 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              Publications and projects
            </h2>
          </FadeIn>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {sections.map((item, index) => (
              <FadeIn key={item.title} delay={index * 0.05}>
                <article className="rounded-2xl border border-slate-200 bg-white p-7 shadow-soft">
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="text-lg font-semibold text-slate-950">{item.title}</h3>
                    <ExternalLink className="text-slate-400" size={18} />
                  </div>
                  <p className="mt-4 text-sm leading-7 text-slate-600">{item.body}</p>
                  <span className="mt-6 inline-flex rounded-full border border-sky-100 bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700">
                    {item.status}
                  </span>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
