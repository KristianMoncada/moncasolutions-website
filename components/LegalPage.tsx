10m ago
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/lib/site";
import Footer from "./Footer";
 
/**
 * Shared layout for the Privacy Policy and Terms of Service pages.
 * Keeps the same navy/volt look as the home page with a simple header.
 */
export default function LegalPage({
  title,
  effectiveDate,
  children,
}: {
  title: string;
  effectiveDate: string;
  children: ReactNode;
}) {
  return (
    <>
      <header className="sticky top-0 z-50 border-b border-white/10 bg-navy/85 backdrop-blur">
        <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-5">
          <Link href="/" aria-label={`${site.name} home`} className="shrink-0">
            <Image src="/logo.svg" alt={site.name} width={160} height={45} priority />
          </Link>
          <Link href="/" className="text-sm text-white/80 transition hover:text-volt">
            &larr; Back to home
          </Link>
        </div>
      </header>
 
      <main className="py-16 sm:py-24">
        <article className="mx-auto max-w-3xl px-5">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-volt">Legal</p>
          <h1 className="mt-4 font-display text-3xl leading-tight sm:text-4xl">{title}</h1>
          <p className="mt-4 text-sm text-slate-brand">Effective date: {effectiveDate}</p>
 
          <div className="mt-8 rounded-2xl border border-white/10 bg-navy-light px-5 py-4 text-sm text-slate-brand">
            This page is written in plain English to explain how we operate. It is a general
            summary, not legal advice.
          </div>
 
          <div className="legal-content mt-10">{children}</div>
        </article>
      </main>
 
      <Footer />
    </>
  );
}