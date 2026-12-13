import Image from "next/image";
import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 text-sm text-slate-brand sm:flex-row">
        <Image src="/logo.svg" alt={site.name} width={130} height={37} />
        <nav className="flex gap-6">
          <a href="#services" className="hover:text-volt">Services</a>
          <a href="#work" className="hover:text-volt">Work</a>
          <a href={`mailto:${site.email}`} className="hover:text-volt">Email</a>
        </nav>
        <p>&copy; {new Date().getFullYear()} {site.name}</p>
      </div>
    </footer>
  );
}
