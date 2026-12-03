import Image from "next/image";
import { img } from "@/lib/images";
import { mailtoHref, waProduct } from "@/lib/site";
import { ArrowIcon, WhatsAppIcon } from "./icons";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const products = [
  {
    id: "mixed-spices",
    no: "01",
    name: "Tastii Mixed Spices",
    short: "Mixed Spices",
    img: img.mixedSpices,
    alt: "Tastii Mixed Spices sachets arranged in front of the carton",
    blurb:
      "A full-bodied spice blend for your everyday cooking. Add a pinch to stews, soups and rice, and let every pot taste like a celebration.",
    panel: "bg-[#2b140e] text-cream",
    eyebrow: "text-brand-yellow",
    link: "text-cream/85 hover:text-white",
    mobileAspect: "aspect-[4/5]",
  },
  {
    id: "curry-powder",
    no: "02",
    name: "Tastii Curry Powder",
    short: "Curry Powder",
    img: img.currCarton,
    alt: "Tastii Curry Powder sachets in front of the carton",
    blurb:
      "A golden, aromatic staple for the kitchen. Stir it into rice, sauces and stews for colour and flavour in every spoonful.",
    panel: "bg-[#f7c531] text-ink",
    eyebrow: "text-brand-red",
    link: "text-ink/80 hover:text-ink",
    mobileAspect: "aspect-[4/3]",
  },
  {
    id: "thyme",
    no: "03",
    name: "Tastii Thyme",
    short: "Thyme",
    img: img.thyme,
    alt: "Tastii Thyme sachets scattered around the carton",
    blurb:
      "A classic herb seasoning for soups, stews, sauces and more. Simple to use, a little sprinkle goes into every pot.",
    panel: "bg-[#134f28] text-cream",
    eyebrow: "text-brand-yellow",
    link: "text-cream/85 hover:text-white",
    mobileAspect: "aspect-[4/5]",
  },
];

export default function Products() {
  return (
    <section id="products" className="scroll-mt-16 bg-sand py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="Our products"
            title="The Tastii range"
            intro="Three essential seasonings, each ready for the pot."
          />
        </Reveal>

        <div className="mt-16 space-y-8 sm:space-y-10">
          {products.map((p, i) => (
            <Reveal key={p.id}>
              <article
                id={p.id}
                className={`group/panel scroll-mt-24 overflow-hidden rounded-[2rem] shadow-[0_30px_60px_-35px_rgba(28,20,16,0.55)] ${p.panel}`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-2">
                  <div
                    className={`relative ${p.mobileAspect} sm:aspect-[4/3] lg:aspect-auto lg:min-h-[640px] ${
                      i % 2 ? "lg:order-2" : ""
                    }`}
                  >
                    <Image
                      src={p.img}
                      alt={p.alt}
                      fill
                      placeholder="blur"
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      className="object-cover transition duration-1000 ease-out group-hover/panel:scale-[1.04]"
                    />
                  </div>

                  <div className="relative flex flex-col justify-center overflow-hidden p-8 sm:p-12 lg:p-16">
                    <span
                      aria-hidden
                      className="pointer-events-none absolute -top-4 right-6 select-none font-display text-[9rem] font-semibold leading-none opacity-[0.07] sm:text-[12rem]"
                    >
                      {p.no}
                    </span>
                    <p className={`relative font-bold uppercase tracking-[0.2em] text-xs ${p.eyebrow}`}>
                      Product {p.no}
                    </p>
                    <h3 className="relative mt-3 font-display text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-[3.4rem]">
                      {p.name}
                    </h3>
                    <p className="relative mt-6 max-w-md text-lg leading-relaxed opacity-85">{p.blurb}</p>

                    <div className="relative mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
                      <a
                        href={waProduct(p.name)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/btn inline-flex items-center justify-center gap-2.5 rounded-full bg-[#25d366] px-7 py-4 font-bold text-ink shadow-lg shadow-black/20 transition duration-300 hover:-translate-y-0.5 hover:bg-[#3ee57d]"
                      >
                        <WhatsAppIcon className="h-5 w-5" />
                        Enquire on WhatsApp
                      </a>
                      <a
                        href={mailtoHref(`Enquiry about ${p.name}`)}
                        className={`group/btn inline-flex items-center justify-center gap-2 px-2 py-2 font-bold underline decoration-current/40 underline-offset-[6px] transition hover:decoration-current ${p.link}`}
                      >
                        Or email us <ArrowIcon />
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
