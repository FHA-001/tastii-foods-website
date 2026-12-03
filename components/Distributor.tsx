import Image from "next/image";
import { img } from "@/lib/images";
import { mailtoHref, site, waDistributor } from "@/lib/site";
import { MailIcon, PhoneIcon, WhatsAppIcon } from "./icons";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const steps = [
  { title: "Reach out", text: "Message us on WhatsApp, call customer care or send an email." },
  { title: "Tell us about your business", text: "Share who you are and the area you serve." },
  { title: "Talk to our team", text: "Our team will respond to your enquiry." },
];

export default function Distributor() {
  return (
    <section id="distributors" className="scroll-mt-16 bg-[#134f28] py-24 text-cream sm:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-5 sm:px-8 lg:grid-cols-[1fr_1fr] lg:gap-16">
        <Reveal>
          <SectionHeading
            tone="dark"
            eyebrow="Retailers & distributors"
            title="Become a Tastii Distributor"
            intro="Are you a retailer or distributor interested in Tastii Mixed Spices, Curry Powder or Thyme? Get in touch with our team to make an enquiry."
          />

          <ol className="mt-10 space-y-5">
            {steps.map((s, i) => (
              <li key={s.title} className="flex gap-5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand-yellow font-display text-lg font-semibold text-ink">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-display text-xl font-semibold">{s.title}</h3>
                  <p className="mt-1 text-cream/70">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href={waDistributor}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#25d366] px-8 py-4 font-bold text-ink shadow-lg shadow-black/25 transition duration-300 hover:-translate-y-0.5 hover:bg-[#3ee57d]"
            >
              <WhatsAppIcon className="h-5 w-5" /> Enquire on WhatsApp
            </a>
            <a href={site.phones[0].href} className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-cream/50 px-7 py-[14px] font-bold transition hover:bg-cream hover:text-ink">
              <PhoneIcon className="h-5 w-5" /> Call us
            </a>
            <a href={mailtoHref("Distributor enquiry")} className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-cream/50 px-7 py-[14px] font-bold transition hover:bg-cream hover:text-ink">
              <MailIcon className="h-5 w-5" /> Email us
            </a>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="mx-auto grid max-w-md grid-cols-3 gap-3 sm:gap-4 lg:max-w-none">
            {[
              { src: img.mixedSpices, alt: "Tastii Mixed Spices sachets and carton", label: "Mixed Spices", cls: "" },
              { src: img.currCarton, alt: "Tastii Curry Powder sachets and carton", label: "Curry Powder", cls: "mt-10 sm:mt-14" },
              { src: img.thyme, alt: "Tastii Thyme sachets and carton", label: "Thyme", cls: "" },
            ].map((t) => (
              <figure key={t.label} className={`${t.cls}`}>
                <div className="relative aspect-[3/4.4] overflow-hidden rounded-2xl shadow-2xl ring-1 ring-black/20 sm:rounded-3xl">
                  <Image src={t.src} alt={t.alt} fill placeholder="blur" sizes="(min-width: 1024px) 14vw, 30vw" className="object-cover" />
                </div>
                <figcaption className="mt-3 text-center text-[0.68rem] font-bold uppercase tracking-[0.08em] text-brand-yellow sm:text-sm sm:tracking-[0.14em]">
                  {t.label}
                </figcaption>
              </figure>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
