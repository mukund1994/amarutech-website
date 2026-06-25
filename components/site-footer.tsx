import Link from "next/link";
import { Mail } from "lucide-react";
import { navItems } from "@/data/content";

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid size-9 place-items-center rounded-xl bg-slate-950 text-sm font-bold text-sky-300">
              A
            </span>
            <span className="font-semibold text-slate-950">AmaruTech</span>
          </div>
          <p className="mt-4 max-w-xl text-sm leading-7 text-slate-600">
            Research-driven offensive security for teams that need precise findings, practical
            remediation guidance and credible validation of real attack paths.
          </p>
          <div className="mt-6 flex flex-col gap-3 text-sm text-slate-600 sm:flex-row sm:gap-5">
            <a className="inline-flex items-center gap-2 hover:text-sky-600" href="mailto:hello@amarutech.co.nz">
              <Mail size={16} /> hello@amarutech.co.nz
            </a>
            <a className="inline-flex items-center gap-2 hover:text-sky-600" href="mailto:contact@amarutech.co.nz">
              <Mail size={16} /> contact@amarutech.co.nz
            </a>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-3 lg:justify-self-end">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="text-slate-500 hover:text-slate-950">
              {item.label}
            </Link>
          ))}
        </div>
      </div>
      <div className="border-t border-slate-200 py-5 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} AmaruTech. All rights reserved.
      </div>
    </footer>
  );
}
