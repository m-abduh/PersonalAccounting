import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";

type FieldProps = {
  label: string;
  required?: boolean;
  children: ReactNode;
  className?: string;
};

export function Field({ label, required, children, className = "" }: FieldProps) {
  return (
    <label className={`block ${className}`.trim()}>
      <span className="text-xs md:text-sm font-medium text-slate-600">
        {label} {required ? <span className="text-rose-500">*</span> : null}
      </span>
      <div className="mt-1.5">{children}</div>
    </label>
  );
}

const base = "w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-base text-slate-900 placeholder:text-slate-400 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/10";

export function Input(props: InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={`${base} ${props.className ?? ""}`.trim()} />;
}

export function Select(props: SelectHTMLAttributes<HTMLSelectElement>) {
  return <select {...props} className={`${base} ${props.className ?? ""}`.trim()} />;
}

export function Textarea(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea {...props} className={`${base} ${props.className ?? ""}`.trim()} />;
}

export function InputReadonly({ value, className = "" }: { value: string; className?: string }) {
  return <input readOnly value={value} className={`w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-base text-slate-800 ${className}`.trim()} />;
}

