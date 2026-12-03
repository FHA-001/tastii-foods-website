import Image from "next/image";
import { img } from "@/lib/images";
import { aboutExtra, companyFacts, site } from "@/lib/site";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function About() {
  return (
    <section id="about" className="scroll-mt-16 py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-5 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-24">
        <Reveal>
          <div className="relative mx-auto max-w-md pb-12 lg:max-w-none lg:pr-10">
            <div aria-hidden className="absolute -left-4 top-8 h-full w-full -rotate-2 rounded-3xl bg-brand-yellow/70" />
            <div className="relative aspect-[4/5] -rotate-2 overflow-hidden rounded-3xl shadow-2xl ring-1 ring-ink/10">
              <Image
                src={img.posterDark}
                alt="Tastii promotional artwork: Just a pinch and it’s magical, with Curry Powder, Mixed Spices, Thyme and a plate of chicken stew"
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-2 right-0 h-40 w-40 rotate-3 overflow-hidden rounded-2xl border-[6px] border-cream shadow-xl sm:h-52 sm:w-52">
              <Image src={img.currRice} alt="Curry rice made with Tastii" fill placeholder="blur" sizes="208px" className="object-cover" />
            </div>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <SectionHeading eyebrow="About Tastii" title="Seasoning made for the Nigerian kitchen." />
          <p className="mt-6 text-lg leading-relaxed text-ink/75">
            {site.name} is a Nigerian food brand based in Kano State, producing spices for everyday cooking. Our range of Mixed Spices, Curry Powder and Thyme comes in convenient sachets, so adding flavour to your pot is quick and simple.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-ink/75">
            We believe good food starts with good seasoning. That is why we are committed to dependable quality and taste you can count on: naturally Tastii, every time.
          </p>

          <div className="mt-9 overflow-hidden rounded-3xl bg-white ring-1 ring-ink/10">
            <p className="border-b border-ink/10 bg-sand/60 px-6 py-3 text-xs font-bold uppercase tracking-[0.18em] text-ink/60">
              Company at a glance
            </p>
            <dl className="divide-y divide-ink/10">
              {companyFacts.map((f) => (
                <div key={f.label} className="grid gap-1 px-6 py-4 sm:grid-cols-[9rem_1fr] sm:gap-6">
                  <dt className="text-sm font-semibold text-ink/55">{f.label}</dt>
                  <dd className="font-semibold">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {aboutExtra.length > 0 && (
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {aboutExtra.map((e) => (
                <div key={e.title} className="rounded-2xl bg-sand/70 p-6">
                  <h3 className="font-display text-xl font-semibold">{e.title}</h3>
                  <p className="mt-2 text-ink/70">{e.text}</p>
                </div>
              ))}
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
