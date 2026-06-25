import type { Metadata } from "next";
import { FadeIn } from "@/components/animations";
import { ButtonLink } from "@/components/button-link";
import { Card } from "@/components/card";
import { Section } from "@/components/section";
import { services } from "@/data/content";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Manual-first penetration testing, API security testing, cloud security reviews, mobile security, architecture review and source code review from AmaruTech."
};

const focusAreas = [
  "OWASP Top 10",
  "OWASP API Security",
  "Business Logic",
  "Authentication",
  "Authorization",
  "SSRF",
  "XSS",
  "SQL Injection",
  "File Upload",
  "Race Conditions",
  "Cloud Misconfiguration"
];

export default function ServicesPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-slate-950 px-5 py-24 sm:px-6 sm:py-32 lg:px-8">
        <div className="surface-grid absolute inset-0 opacity-30" aria-hidden="true" />
        <FadeIn className="relative mx-auto max-w-7xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sky-300">Services</p>
          <h1 className="mt-6 max-w-4xl text-4xl font-semibold tracking-tight text-white sm:text-6xl">
            Offensive security services with manual depth
          </h1>
          <p className="mt-7 max-w-3xl text-lg leading-8 text-slate-300">
            AmaruTech assessments combine structured methodology with manual testing to identify
            vulnerabilities, abuse cases and chained attack paths that automated scans commonly miss.
          </p>
        </FadeIn>
      </section>

      <Section
        title="Assessment capabilities"
        description="Each service is scoped around the application, environment and business context being tested."
      >
        <div className="grid gap-5 lg:grid-cols-2">
          {services.map((service, index) => (
            <FadeIn key={service.title} delay={index * 0.04}>
              <Card title={service.title} icon={service.icon}>
                <p>{service.summary}</p>
                <p className="mt-4">{service.details}</p>
              </Card>
            </FadeIn>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Coverage"
        title="Common focus areas"
        description="Testing is tailored to each target, but these areas commonly receive close manual attention."
        className="bg-white"
      >
        <div className="flex flex-wrap gap-3">
          {focusAreas.map((area) => (
            <span
              key={area}
              className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700 shadow-sm"
            >
              {area}
            </span>
          ))}
        </div>
      </Section>

      <section className="bg-slate-50 px-5 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-3xl border border-sky-100 bg-white p-8 shadow-soft sm:p-10">
          <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <h2 className="text-2xl font-semibold text-slate-950">Plan a focused assessment</h2>
              <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-600">
                Share the application, API, cloud environment or codebase you want reviewed and
                AmaruTech will help define a practical scope.
              </p>
            </div>
            <ButtonLink href="/contact">Request an Assessment</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
