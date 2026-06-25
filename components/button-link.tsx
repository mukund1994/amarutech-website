import Link from "next/link";
import type { ReactNode } from "react";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
};

export function ButtonLink({ href, children, variant = "primary" }: ButtonLinkProps) {
  const classes =
    variant === "primary"
      ? "bg-sky-500 text-white shadow-glow hover:bg-sky-400"
      : "border border-slate-300/80 bg-white text-slate-900 shadow-sm hover:border-sky-300 hover:bg-slate-50";

  return (
    <Link
      href={href}
      className={`inline-flex min-h-12 items-center justify-center rounded-xl px-5 text-sm font-semibold transition duration-200 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:ring-offset-2 ${classes}`}
    >
      {children}
    </Link>
  );
}
