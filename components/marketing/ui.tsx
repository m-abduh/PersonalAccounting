import type { ReactNode } from "react";
import Link from "next/link";
import { IconArrowRight } from "@tabler/icons-react";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-6xl px-4 sm:px-6 ${className}`.trim()}>{children}</div>;
}

export function Section({
  id,
  eyebrow,
  title,
  body,
  children,
  className = "",
  tone = "default",
  align = "center",
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  body?: string;
  children: ReactNode;
  className?: string;
  tone?: "default" | "muted" | "white";
  align?: "center" | "left";
}) {
  const toneClass = tone === "muted" ? "bg-slate-50 border-y border-slate-200" : tone === "white" ? "bg-white border-y border-slate-200" : "";
  return (
    <section id={id} className={`py-16 sm:py-20 ${toneClass} ${className}`.trim()}>
      <Container>
        <SectionHeading eyebrow={eyebrow} title={title} body={body} align={align} />
        <div className="mt-10">{children}</div>
      </Container>
    </section>
  );
}

export function SectionHeading({ eyebrow, title, body, align = "center" }: { eyebrow?: string; title: string; body?: string; align?: "center" | "left" }) {
  const center = align === "center";
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow ? <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-700 md:text-sm">{eyebrow}</p> : null}
      <h2 className="mt-3 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">{title}</h2>
      {body ? <p className={`mt-3 text-sm leading-7 text-slate-600 sm:text-base ${center ? "mx-auto max-w-2xl" : ""}`.trim()}>{body}</p> : null}
    </div>
  );
}

export function PrimaryButton({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return <Link href={href} className={`inline-flex items-center justify-center gap-2 rounded-lg bg-teal-700 px-5 py-3 text-sm font-medium text-white transition hover:bg-teal-800 ${className}`.trim()}>{children}</Link>;
}

export function SecondaryButton({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return <Link href={href} className={`inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white px-5 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50 ${className}`.trim()}>{children}</Link>;
}

export function ArrowCta({ href, children }: { href: string; children: ReactNode }) {
  return <PrimaryButton href={href}>{children} <IconArrowRight size={16} stroke={1.8} /></PrimaryButton>;
}

export function CheckIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="mt-0.5 shrink-0 text-teal-600" aria-hidden="true">
      <path d="M20 6 9 17l-5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
