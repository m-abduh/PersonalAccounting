import type { ButtonHTMLAttributes, ReactNode } from "react";
import Link from "next/link";

type Variant = "primary" | "secondary" | "ghost" | "danger";

const styles: Record<Variant, string> = {
  primary: "bg-teal-700 text-white hover:bg-teal-800 border-transparent",
  secondary: "bg-white text-slate-700 border-slate-200 hover:bg-slate-50",
  ghost: "bg-transparent text-slate-600 border-transparent hover:bg-slate-50 hover:text-slate-900",
  danger: "bg-white text-rose-700 border-rose-200 hover:bg-rose-50",
};

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  icon?: ReactNode;
};

export function Button({ variant = "secondary", icon, className = "", children, type = "button", ...props }: ButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 rounded-lg border px-4 py-2 text-xs md:text-sm font-medium transition ${styles[variant]} ${className}`.trim()}
      {...props}
    >
      {icon}
      {children}
    </button>
  );
}

type ButtonLinkProps = {
  href: string;
  variant?: Variant;
  icon?: ReactNode;
  className?: string;
  children: ReactNode;
};

export function ButtonLink({ href, variant = "secondary", icon, className = "", children }: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center gap-2 rounded-lg border px-4 py-2 text-xs md:text-sm font-medium transition ${styles[variant]} ${className}`.trim()}
    >
      {icon}
      {children}
    </Link>
  );
}

