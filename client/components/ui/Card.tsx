import type { ReactNode } from "react";

type CardProps = {
  children: ReactNode;
  className?: string;
};

export function Card({ children, className = "" }: CardProps) {
  return <section className={`rounded-2xl border border-slate-200 bg-white shadow-sm ${className}`.trim()}>{children}</section>;
}

type CardHeaderProps = {
  title: string;
  subtitle?: string;
  action?: ReactNode;
  className?: string;
};

export function CardHeader({ title, subtitle, action, className = "" }: CardHeaderProps) {
  return (
    <div className={`flex flex-col gap-3 border-b border-slate-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between ${className}`.trim()}>
      <div className="min-w-0">
        <h2 className="text-base font-semibold sm:text-lg text-slate-900">{title}</h2>
        {subtitle ? <p className="mt-1 text-xs md:text-sm text-slate-500">{subtitle}</p> : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}

export function CardBody({ children, className = "" }: CardProps) {
  return <div className={`p-5 ${className}`.trim()}>{children}</div>;
}

export function CardFooter({ children, className = "" }: CardProps) {
  return <div className={`border-t border-slate-200 px-5 py-4 ${className}`.trim()}>{children}</div>;
}
