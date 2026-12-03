import Image from "next/image";
import { img } from "@/lib/images";
import { ArrowIcon } from "./icons";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const gallery = [
  { src: img.currRice, alt: "Yellow rice on a white platter, shown with Tastii Curry Powder and Mixed Spices", label: "Curry rice", cls: "col-span-2 row-span-2 md:col-start-1 md:row-start-1" },
  { src: img.dishChicken, alt: "A bowl of spiced chicken", label: "Spiced chicken", cls: "md:col-start-3 md:row-start-1" },
  { src: img.dishYellowRice, alt: "A platter of seasoned yellow rice with vegetables", label: "Seasoned rice", cls: "md:col-start-4 md:row-start-1" },
  { src: img.fishStew, alt: "A bowl of fish stew surrounded by Tastii sachets", label: "Fish stew", cls: "row-span-2 md:col-start-3 md:row-start-2" },
  { src: img.dishFriedFish, alt: "A tray of seasoned fried fish", label: "Fried fish", cls: "md:col-start-4 md:row-start-2" },
  { src: img.dishSpaghetti, alt: "A bowl of spiced spaghetti", label: "Spiced spaghetti", cls: "md:col-start-4 md:row-start-3" },
];

export default function Inspiration() {
  return (
    <section id="inspiration" className="scroll-mt-16 bg-ink py-24 text-cream sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            tone="dark"
            eyebrow="Food inspiration"
            title="Made for the dishes you love."
            intro="Rice, chicken, fish, stew and spaghetti: see how Tastii spices show up in everyday cooking."
          />
        </Reveal>

        <div className="mt-14 grid auto-rows-[150px] grid-flow-dense grid-cols-2 gap-3 sm:auto-rows-[200px] md:grid-cols-4 md:gap-4 lg:auto-rows-[250px]">
          {gallery.map((g, i) => (
            <Reveal key={g.label} delay={(i % 3) * 90} className={g.cls}>
              <figure className="group relative h-full w-full overflow-hidden rounded-2xl">
                <Image src={g.src} alt={g.alt} fill placeholder="blur" sizes="(min-width: 768px) 25vw, 50vw" className="object-cover transition duration-700 group-hover:scale-105" />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <figcaption className="absolute bottom-3 left-3 rounded-full bg-cream/95 px-3.5 py-1.5 text-xs font-bold text-ink sm:text-sm">
                  {g.label}
                </figcaption>
              </figure>
            </Reveal>
          ))}
          <Reveal className="col-span-2 md:col-start-1 md:row-start-3">
            <div className="flex h-full flex-col justify-center rounded-2xl bg-brand-red p-6 sm:p-9">
              <p className="font-display text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
                Just a pinch and it’s magical!
              </p>
              <a href="#products" className="group/btn mt-5 inline-flex w-fit items-center gap-2 font-bold text-brand-yellow hover:underline">
                Meet the spices <ArrowIcon />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
