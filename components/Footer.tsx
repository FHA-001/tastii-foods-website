import Image from "next/image";
import { img } from "@/lib/images";
import { mailtoHref, navLinks, site, waGeneral } from "@/lib/site";
import { WhatsAppIcon } from "./icons";

export default function Footer() {
  return (
    <footer className="bg-ink text-cream/80">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-[1.3fr_0.7fr_1fr]">
          <div>
            <Image src={img.logo} alt="Tastii Foods logo" className="h-16 w-auto" sizes="88px" />
            <p className="mt-5 font-display text-xl font-semibold text-cream">{site.name}</p>
            <p className="mt-2 text-cream/60">{site.tagline}</p>
            <a href={waGeneral} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#25d366] px-5 py-2.5 text-sm font-bold text-ink transition hover:bg-[#3ee57d]">
              <WhatsAppIcon className="h-4 w-4" /> Chat on WhatsApp
            </a>
          </div>
          <nav aria-label="Footer">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-yellow">Explore</p>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((l) => (
                <li key={l.href}><a href={l.href} className="transition-colors hover:text-white">{l.label}</a></li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-yellow">Customer care</p>
            <ul className="mt-4 space-y-2.5">
              {site.phones.map((p) => (
                <li key={p.href}><a href={p.href} className="transition-colors hover:text-white">{p.display}</a></li>
              ))}
              <li><a href={mailtoHref()} className="break-words transition-colors hover:text-white">{site.email}</a></li>
              <li className="pt-1 leading-snug text-cream/65">{site.address}.</li>
            </ul>
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-cream/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {site.name}. All rights reserved.</p>
          <a href="#home" className="transition-colors hover:text-white">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
