import type { ReactNode } from "react";

interface StatCardProps {
  title: string;
  value: number | string;
  description: string;
  icon: ReactNode;
  iconClass: string;
}

export default function StatCard({
  title,
  value,
  description,
  icon,
  iconClass,
}: StatCardProps) {
  return (
    <div className="group rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_8px_30px_-20px_rgba(15,23,42,.2)] transition duration-200 hover:-translate-y-0.5 hover:border-brand-100 hover:shadow-[0_18px_36px_-24px_rgba(79,70,229,.3)]">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">
            {title}
          </p>

          <h3 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
            {value}
          </h3>
        </div>

        <div className={`rounded-2xl p-3.5 transition-transform duration-200 group-hover:scale-105 ${iconClass}`}>
          {icon}
        </div>
      </div>

      <p className="mt-4 text-xs text-slate-500">
        {description}
      </p>
    </div>
  );
}