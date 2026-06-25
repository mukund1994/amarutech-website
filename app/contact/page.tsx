import type { Metadata } from "next";
import { Mail, Send } from "lucide-react";
import { FadeIn } from "@/components/animations";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact AmaruTech to request a penetration test, API security assessment, cloud security review or security research engagement."
};

export default function ContactPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-slate-950 px-5 py-24 sm:px-6 sm:py-32 lg:px-8">
        <div className="surface-grid absolute inset-0 opacity-30" aria-hidden="true" />
        <FadeIn className="relative mx-auto max-w-7xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sky-300">Contact</p>
          <h1 className="mt-6 max-w-4xl text-4xl font-semibold tracking-tight text-white sm:text-6xl">
            Request an assessment
          </h1>
          <p className="mt-7 max-w-3xl text-lg leading-8 text-slate-300">
            Share a brief outline of your application, API, cloud environment or security question.
            AmaruTech will respond with next steps for scoping.
          </p>
        </FadeIn>
      </section>

      <section className="bg-slate-50 px-5 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <FadeIn className="rounded-2xl border border-slate-200 bg-white p-7 shadow-soft sm:p-8">
            <h2 className="text-2xl font-semibold text-slate-950">Email</h2>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              Use either address for assessment requests, research enquiries or responsible
              disclosure coordination.
            </p>
            <div className="mt-7 space-y-4">
              <a
                href="mailto:hello@amarutech.co.nz"
                className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700 transition hover:border-sky-200 hover:bg-white hover:text-sky-700"
              >
                <Mail size={18} /> hello@amarutech.co.nz
              </a>
              <a
                href="mailto:contact@amarutech.co.nz"
                className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700 transition hover:border-sky-200 hover:bg-white hover:text-sky-700"
              >
                <Mail size={18} /> contact@amarutech.co.nz
              </a>
            </div>
          </FadeIn>

          <FadeIn delay={0.08} className="rounded-2xl border border-slate-200 bg-white p-7 shadow-soft sm:p-8">
            <form action="#" className="grid gap-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="grid gap-2 text-sm font-medium text-slate-700">
                  Name
                  <input
                    name="name"
                    required
                    autoComplete="name"
                    className="min-h-12 rounded-xl border border-slate-200 bg-white px-4 text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-sky-400 focus:ring-2 focus:ring-sky-100"
                    placeholder="Your name"
                  />
                </label>
                <label className="grid gap-2 text-sm font-medium text-slate-700">
                  Work email
                  <input
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    className="min-h-12 rounded-xl border border-slate-200 bg-white px-4 text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-sky-400 focus:ring-2 focus:ring-sky-100"
                    placeholder="name@company.com"
                  />
                </label>
              </div>
              <label className="grid gap-2 text-sm font-medium text-slate-700">
                Assessment type
                <select
                  name="service"
                  className="min-h-12 rounded-xl border border-slate-200 bg-white px-4 text-slate-950 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-100"
                  defaultValue=""
                >
                  <option value="" disabled>
                    Select a service
                  </option>
                  <option>Web Application Penetration Testing</option>
                  <option>API Security Testing</option>
                  <option>Cloud Security Review</option>
                  <option>Mobile Application Security</option>
                  <option>Security Architecture Review</option>
                  <option>Source Code Review</option>
                </select>
              </label>
              <label className="grid gap-2 text-sm font-medium text-slate-700">
                Message
                <textarea
                  name="message"
                  required
                  rows={6}
                  className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-sky-400 focus:ring-2 focus:ring-sky-100"
                  placeholder="Tell us about the target, scope, timeline and any constraints."
                />
              </label>
              <p className="text-xs leading-6 text-slate-500">
                This static form uses a placeholder submit action. Cloudflare Turnstile will be
                added later before production form handling is connected.
              </p>
              <button
                type="submit"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-sky-500 px-5 text-sm font-semibold text-white shadow-glow transition hover:bg-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:ring-offset-2 sm:w-fit"
              >
                <Send size={17} /> Send Enquiry
              </button>
            </form>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
