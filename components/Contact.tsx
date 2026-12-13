import { site } from "@/lib/site";
import { Button } from "./ui";

export default function Contact() {
  return (
    <section id="contact" className="py-24">
      <div className="mx-auto max-w-4xl px-5">
        <div className="relative overflow-hidden rounded-[2rem] border border-volt/30 bg-navy-light px-6 py-16 text-center sm:px-16">
          <div className="absolute -bottom-32 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-volt/20 blur-[100px]" />
          <div className="relative">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-volt">Contact</p>
            <h2 className="mt-4 font-display text-2xl leading-tight sm:text-3xl">
              Let&apos;s talk about your business
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-slate-brand">
              Book a free 30-minute consultation, or send an email and we&apos;ll get back to you
              within one business day.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button href={site.calendlyUrl} external>
                Book on Calendly
              </Button>
              <Button href={`mailto:${site.email}?subject=Hello%20Monca%20Solutions`} variant="ghost">
                Email us
              </Button>
            </div>
            <a
              href={`mailto:${site.email}`}
              className="mt-6 inline-block text-sm text-white/70 hover:text-volt"
            >
              {site.email}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
