import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

type CardProps = {
  icon?: LucideIcon;
  title: string;
  children: ReactNode;
};

export function Card({ icon: Icon, title, children }: CardProps) {
  return (
    <article className="group h-full rounded-2xl border border-slate-200 bg-white p-7 shadow-soft transition duration-200 hover:-translate-y-0.5 hover:border-sky-200 hover:shadow-lg">
      {Icon ? (
        <div className="mb-6 grid size-11 place-items-center rounded-xl border border-sky-100 bg-sky-50 text-sky-600">
          <Icon size={21} />
        </div>
      ) : null}
      <h3 className="text-lg font-semibold tracking-tight text-slate-950">{title}</h3>
      <div className="mt-4 text-sm leading-7 text-slate-600">{children}</div>
    </article>
  );
}
