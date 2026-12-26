import type { ReactNode } from "react";

export function TableWrap({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`overflow-x-auto overflow-y-visible overscroll-x-contain ${className}`.trim()}>{children}</div>;
}

type TableProps = {
  children: ReactNode;
  minWidth?: string;
  className?: string;
};

export function Table({ children, minWidth = "min-w-[680px]", className = "" }: TableProps) {
  return <table className={`w-full ${minWidth} text-left text-xs md:text-sm ${className}`.trim()}>{children}</table>;
}

export function Th({ children, align = "left", className = "" }: { children?: ReactNode; align?: "left" | "right"; className?: string }) {
  return <th className={`px-5 py-3 font-semibold ${align === "right" ? "text-right" : ""} ${className}`.trim()}>{children}</th>;
}

export function Td({ children, align = "left", className = "" }: { children?: ReactNode; align?: "left" | "right"; className?: string }) {
  return <td className={`px-5 py-3.5 ${align === "right" ? "text-right whitespace-nowrap" : ""} ${className}`.trim()}>{children}</td>;
}

export function TableHead({ children }: { children: ReactNode }) {
  return <thead className="bg-slate-50 text-xs md:text-sm uppercase tracking-wide text-slate-500">{children}</thead>;
}

export function TableBody({ children }: { children: ReactNode }) {
  return <tbody className="divide-y divide-slate-100">{children}</tbody>;
}
