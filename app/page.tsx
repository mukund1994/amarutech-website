import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { FadeIn } from "@/components/animations";
import { ButtonLink } from "@/components/button-link";
import { Card } from "@/components/card";
import { HeroVisual } from "@/components/hero-visual";
import { Section } from "@/components/section";
import { methodology, researchItems, services } from "@/data/content";

export default function HomePage() {
  return (
    <>
      <section className="relative isolate min-h-[calc(100svh-4.5rem)] overflow-hidden bg-slate-950">
        <HeroVisual />
        <div className="relative mx-auto flex min-h-[calc(100svh-4.5rem)] max-w-7xl items-center px-5 py-24 sm:px-6 lg:px-8">
          <FadeIn className="max-w-4xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sky-300">
              AmaruTech Offensive Security
            </p>
            <h1 className="mt-7 max-w-4xl text-5xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">
              Research-driven Offensive Security
            </h1>
            <p className="mt-8 max-w-3xl text-lg leading-8 text-slate-300 sm:text-xl">
              Manual penetration testing, API security assessments, cloud security reviews and
              security research focused on identifying real attack paths before adversaries do.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/contact">Request an Assessment</ButtonLink>
              <ButtonLink href="/services" variant="secondary">
                View Services
              </ButtonLink>
            </div>
          </FadeIn>
        </div>
      </section>

      <Section
        eyebrow="Services"
        title="Manual security assessments for modern attack surfaces"
        description="Focused offensive security work for products, platforms and cloud environments where automated output is not enough."
      >
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => (
            <FadeIn key={service.title} delay={index * 0.04}>
              <Card title={service.title} icon={service.icon}>
                <p>{service.summary}</p>
              </Card>
            </FadeIn>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Methodology"
        title="Structured enough for assurance. Flexible enough for real attackers."
        description="Every engagement follows a clear path from context gathering to validation, reporting and retesting."
        className="bg-white"
      >
        <div className="grid gap-5 lg:grid-cols-6">
          {methodology.slice(0, 6).map((step, index) => (
            <FadeIn key={step.title} delay={index * 0.04}>
              <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-soft transition duration-200 hover:-translate-y-0.5 hover:border-sky-200">
                <div className="flex items-center justify-between gap-4">
                  <step.icon className="text-sky-600" size={22} />
                  <span className="text-xs font-semibold text-slate-400">0{index + 1}</span>
                </div>
                <h3 className="mt-6 text-base font-semibold text-slate-950">{step.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{step.body}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Research"
        title="Security research that informs practical testing"
        description="AmaruTech combines consulting delivery with ongoing research, disclosure and technical writing."
      >
        <div className="grid gap-5 lg:grid-cols-3">
          {researchItems.slice(0, 3).map((item, index) => (
            <FadeIn key={item.title} delay={index * 0.05}>
              <Card title={item.title} icon={item.icon}>
                <p>{item.body}</p>
              </Card>
            </FadeIn>
          ))}
        </div>
        <div className="mt-12 rounded-3xl border border-sky-100 bg-white p-7 shadow-soft sm:p-9">
          <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <h3 className="text-xl font-semibold text-slate-950">Vulnerability research and CVE publication</h3>
              <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-600">
                Research themes include responsible disclosure, vulnerability research, CVE research
                and publication, and technical write-ups that help engineering teams understand root cause.
              </p>
            </div>
            <Link
              href="/research"
              className="inline-flex items-center gap-2 rounded-lg text-sm font-semibold text-sky-600 hover:text-slate-950"
            >
              View Research <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </Section>

      <section className="bg-white px-5 py-24 sm:px-6 lg:px-8">
        <FadeIn className="mx-auto max-w-7xl rounded-3xl border border-slate-200 bg-slate-950 p-8 shadow-2xl shadow-slate-950/10 sm:p-10 lg:p-12">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <div className="flex items-center gap-2 text-sm font-semibold text-sky-300">
                <CheckCircle2 size={18} /> Clear scope, credible findings, practical remediation.
              </div>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Need a security assessment with manual depth?
              </h2>
            </div>
            <ButtonLink href="/contact">Request an Assessment</ButtonLink>
          </div>
        </FadeIn>
      </section>
    </>
  );
}
