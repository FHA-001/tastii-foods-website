import Image from "next/image";
import { img } from "@/lib/images";
import { waGeneral } from "@/lib/site";
import { ArrowIcon, WhatsAppIcon } from "./icons";

const delay = (ms: number) => ({ animationDelay: `${ms}ms` });

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-[72px]">
      <div aria-hidden className="pointer-events-none absolute -left-40 top-10 h-[34rem] w-[34rem] rounded-full bg-brand-yellow/25 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -right-32 bottom-0 h-[28rem] w-[28rem] rounded-full bg-brand-red/10 blur-3xl" />

      <div className="relative mx-auto grid min-h-[calc(100svh-72px)] max-w-7xl grid-cols-1 items-center gap-14 px-5 pb-20 pt-10 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:pb-16 lg:pt-8">
        <div>
          <p style={delay(0)} className="fade-up mb-6 inline-flex items-center gap-2.5 rounded-full border border-ink/10 bg-white/70 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-ink/70">
            <span className="h-2 w-2 rounded-full bg-brand-green" />
            Spices from Kano, Nigeria
          </p>

          <h1 style={delay(100)} className="fade-up text-balance font-display text-[3.1rem] font-semibold leading-[0.96] tracking-[-0.025em] sm:text-7xl lg:text-[6rem]">
            Just a pinch and it’s{" "}
            <span className="relative inline-block whitespace-nowrap italic text-brand-red">
              magical.
              <svg aria-hidden viewBox="0 0 220 14" className="absolute -bottom-2 left-0 w-full text-brand-yellow" fill="none" preserveAspectRatio="none">
                <path d="M3 9c40-8 80-8 110-4s70 4 104-2" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
              </svg>
            </span>
          </h1>

          <p style={delay(220)} className="fade-up mt-9 max-w-xl text-lg leading-relaxed text-ink/75 sm:text-xl">
            Tastii Mixed Spices, Curry Powder and Thyme: everyday seasonings made to bring more flavour to the dishes you love.
          </p>

          <div style={delay(340)} className="fade-up mt-10 flex flex-col gap-4 sm:flex-row">
            <a href="#products" className="group/btn inline-flex items-center justify-center gap-3 rounded-full bg-brand-red px-9 py-[1.15rem] text-base font-bold text-white shadow-xl shadow-brand-red/30 transition duration-300 hover:-translate-y-0.5 hover:bg-brand-red-dark hover:shadow-2xl hover:shadow-brand-red/35">
              Explore products <ArrowIcon />
            </a>
            <a href="#contact" className="group/btn inline-flex items-center justify-center gap-3 rounded-full bg-ink px-9 py-[1.15rem] text-base font-bold text-cream shadow-xl shadow-ink/20 transition duration-300 hover:-translate-y-0.5 hover:bg-black">
              Contact us <ArrowIcon />
            </a>
          </div>

          <div style={delay(460)} className="fade-up mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-semibold text-ink/70">
            {[
              ["Mixed Spices", "bg-brand-red", "#mixed-spices"],
              ["Curry Powder", "bg-brand-yellow", "#curry-powder"],
              ["Thyme", "bg-brand-green", "#thyme"],
            ].map(([n, dot, href]) => (
              <a key={n} href={href} className="inline-flex items-center gap-2 transition-colors hover:text-brand-red">
                <span className={`h-2.5 w-2.5 rounded-full ${dot}`} />
                {n}
              </a>
            ))}
            <a href={waGeneral} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-wa underline-offset-4 hover:underline">
              <WhatsAppIcon className="h-4 w-4" /> Chat on WhatsApp
            </a>
          </div>
        </div>

        <div style={delay(250)} className="fade-up relative mx-auto w-full max-w-md lg:ml-auto lg:mr-4 lg:max-w-[min(34rem,calc((100svh-9rem)*0.8))]">
          <div aria-hidden className="absolute -right-3 top-5 h-full w-full rounded-b-[2rem] rounded-t-[999px] bg-brand-red sm:-right-5 sm:top-7" />
          <div aria-hidden className="absolute -left-4 top-24 h-24 w-24 rounded-full bg-brand-yellow/90 sm:-left-8 sm:h-32 sm:w-32" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-b-[2rem] rounded-t-[999px] bg-ink shadow-2xl ring-1 ring-black/10">
            <Image
              src={img.riceChicken}
              alt="Yellow rice with fried chicken, shown with Tastii Curry Powder, Mixed Spices and Thyme sachets"
              fill
              priority
              placeholder="blur"
              sizes="(min-width: 1024px) 45vw, 90vw"
              className="object-cover"
            />
          </div>

          <div
            style={{ ["--rot" as string]: "-8deg" }}
            className="absolute -right-2 top-[38%] grid h-28 w-28 animate-float place-items-center rounded-full bg-brand-yellow p-3.5 text-center shadow-xl ring-4 ring-cream sm:-right-6 sm:h-36 sm:w-36 sm:p-4"
          >
            <span className="font-display text-[0.95rem] font-semibold leading-tight text-ink sm:text-base">
              Naturally Tastii, Every Time
            </span>
          </div>

          <a href="#products" className="group absolute -bottom-5 -left-2 flex items-center gap-3 rounded-2xl bg-white p-3 pr-5 shadow-2xl ring-1 ring-ink/10 transition duration-300 hover:-translate-y-1 sm:-left-6">
            <span className="flex -space-x-3">
              {[
                [img.mixedSpices, "Mixed Spices"],
                [img.currCarton, "Curry Powder"],
                [img.thyme, "Thyme"],
              ].map(([src, alt]) => (
                <span key={alt as string} className="relative block h-12 w-12 overflow-hidden rounded-full ring-2 ring-white sm:h-14 sm:w-14">
                  <Image src={src as typeof img.logo} alt={alt as string} fill sizes="56px" placeholder="blur" className="object-cover" />
                </span>
              ))}
            </span>
            <span className="leading-tight">
              <span className="block font-display text-base font-semibold sm:text-lg">The Tastii range</span>
              <span className="text-xs font-semibold text-brand-red">View products →</span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
