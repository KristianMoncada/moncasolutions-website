import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 text-sm text-slate-brand sm:flex-row">
        <Image src="/logo.svg" alt={site.name} width={130} height={37} />
        <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
          <Link href="/#services" className="hover:text-volt">Services</Link>
          <Link href="/#work" className="hover:text-volt">Work</Link>
          <a href={`mailto:${site.email}`} className="hover:text-volt">Email</a>
          <Link href="/privacy" className="hover:text-volt">Privacy</Link>
          <Link href="/terms" className="hover:text-volt">Terms</Link>
        </nav>
        <p>&copy; {new Date().getFullYear()} {site.name}</p>
      </div>
    </footer>
  );
}
