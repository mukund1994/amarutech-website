import type { Metadata } from "next";
import { Award, Building2, Compass, FileCheck2 } from "lucide-react";
import { FadeIn } from "@/components/animations";
import { Card } from "@/components/card";
import { Section } from "@/components/section";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about AmaruTech, a boutique cybersecurity consultancy focused on research-driven, manual-first offensive security assessments."
};

const principles = [
  {
    title: "Research-driven assessments",
    icon: Compass,
    body: "Testing is shaped by current offensive security research, vulnerability patterns and realistic attacker behavior."
  },
  {
    title: "Manual-first methodology",
    icon: FileCheck2,
    body: "Automation supports the process, but findings come from human analysis, verification and attack-path thinking."
  },
  {
    title: "Disclosure experience",
    icon: Award,
    body: "Bug bounty experience and responsible vulnerability disclosure inform clear evidence, vendor communication and remediation focus."
  },
  {
    title: "Enterprise perspective",
    icon: Building2,
    body: "Government and enterprise security experience supports practical recommendations that fit complex environments."
  }
];

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-slate-950 px-5 py-24 sm:px-6 sm:py-32 lg:px-8">
        <div className="surface-grid absolute inset-0 opacity-30" aria-hidden="true" />
        <FadeIn className="relative mx-auto max-w-7xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sky-300">About</p>
          <h1 className="mt-6 max-w-4xl text-4xl font-semibold tracking-tight text-white sm:text-6xl">
            A boutique consultancy for precise offensive security work
          </h1>
          <p className="mt-7 max-w-3xl text-lg leading-8 text-slate-300">
            AmaruTech helps teams understand security risk through research-driven assessments,
            manual-first methodology and clear reporting focused on real attack paths.
          </p>
        </FadeIn>
      </section>

      <Section
        title="Security work grounded in evidence"
        description="The consultancy is intentionally focused: manual penetration testing, API and cloud security reviews, architecture analysis, source review and vulnerability research."
      >
        <div className="grid gap-5 md:grid-cols-2">
          {principles.map((principle, index) => (
            <FadeIn key={principle.title} delay={index * 0.05}>
              <Card title={principle.title} icon={principle.icon}>
                <p>{principle.body}</p>
              </Card>
            </FadeIn>
          ))}
        </div>
      </Section>

      <section className="bg-white px-5 py-24 sm:px-6 lg:px-8">
        <FadeIn className="mx-auto max-w-4xl">
          <h2 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
            Built for teams that need clarity, not noise
          </h2>
          <div className="mt-7 space-y-5 text-base leading-8 text-slate-600">
            <p>
              AmaruTech approaches security assessments as an evidence-led investigation. The goal
              is not to produce a long list of scanner output, but to identify what can be abused,
              how it can be chained and what should be remediated first.
            </p>
            <p>
              Experience across bug bounty programs, responsible vulnerability disclosure, security
              research, government environments and enterprise systems informs both the testing
              process and the way findings are communicated.
            </p>
          </div>
        </FadeIn>
      </section>
    </>
  );
}
