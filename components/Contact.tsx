import { mailtoHref, mapsUrl, site, waGeneral } from "@/lib/site";
import { MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "./icons";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const iconBox = "grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-brand-red/10 text-brand-red";
const card = "rounded-3xl bg-white p-6 text-ink shadow-xl shadow-black/10 sm:p-8";

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-16 bg-brand-red py-24 text-white sm:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <Reveal>
          <SectionHeading
            tone="dark"
            eyebrow="Contact us"
            title="Let’s talk spices."
            intro="Questions or enquiries about Tastii products? Our customer care team is just a call, a message or an email away."
          />
          <div className="mt-9 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
            <a href={waGeneral} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2.5 rounded-full bg-white px-8 py-4 font-bold text-ink shadow-lg shadow-black/15 transition duration-300 hover:-translate-y-0.5 hover:bg-cream">
              <WhatsAppIcon className="h-5 w-5 text-wa" /> Chat on WhatsApp
            </a>
            <a href={site.phones[0].href} className="inline-flex items-center justify-center gap-2.5 rounded-full border-2 border-white/80 px-8 py-[14px] font-bold transition hover:bg-white hover:text-brand-red">
              <PhoneIcon className="h-5 w-5" /> Call now
            </a>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Reveal className="sm:col-span-2">
            <div className={card}>
              <div className="flex items-center gap-4">
                <span className={iconBox}><PhoneIcon /></span>
                <h3 className="font-display text-2xl font-semibold">Customer care</h3>
              </div>
              <ul className="mt-6 divide-y divide-ink/10">
                {site.phones.map((p, i) => (
                  <li key={p.href} className="flex flex-wrap items-center justify-between gap-3 py-4 first:pt-0 last:pb-0">
                    <a href={p.href} className="text-[1.35rem] font-bold tracking-tight transition-colors hover:text-brand-red min-[400px]:text-2xl sm:text-3xl">
                      {p.display}
                    </a>
                    <span className="flex gap-2">
                      <a href={p.href} className="inline-flex items-center gap-1.5 rounded-full bg-brand-red px-4 py-2 text-sm font-bold text-white transition hover:bg-brand-red-dark">
                        <PhoneIcon className="h-4 w-4" /> Call
                      </a>
                      {i === 0 && (
                        <a href={waGeneral} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-wa px-4 py-2 text-sm font-bold text-white transition hover:bg-wa-dark">
                          <WhatsAppIcon className="h-4 w-4" /> WhatsApp
                        </a>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={80} className="sm:col-span-2">
            <div className={`${card} flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between`}>
              <div className="min-w-0">
                <div className="flex items-center gap-4">
                  <span className={iconBox}><MailIcon /></span>
                  <h3 className="font-display text-2xl font-semibold">Email</h3>
                </div>
                <a href={mailtoHref()} className="mt-4 block break-words text-[0.95rem] font-bold transition-colors hover:text-brand-red sm:text-lg">
                  {site.email}
                </a>
              </div>
              <a href={mailtoHref()} className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full bg-brand-red px-5 py-2.5 text-sm font-bold text-white transition hover:bg-brand-red-dark">
                <MailIcon className="h-4 w-4" /> Send an email
              </a>
            </div>
          </Reveal>

          <Reveal delay={160} className="sm:col-span-2">
            <div className={`${card} flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between`}>
              <div className="flex items-start gap-5 sm:items-center">
                <span className={iconBox}><PinIcon /></span>
                <div>
                  <h3 className="font-display text-2xl font-semibold">Visit us</h3>
                  <address className="mt-1 text-base font-semibold not-italic leading-snug sm:text-lg">
                    {site.addressLines.map((l) => (<span key={l} className="block">{l}</span>))}
                  </address>
                </div>
              </div>
              <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full bg-brand-red px-5 py-2.5 text-sm font-bold text-white transition hover:bg-brand-red-dark">
                <PinIcon className="h-4 w-4" /> Get directions
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
