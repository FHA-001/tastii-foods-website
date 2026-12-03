import Image from "next/image";
import { img } from "@/lib/images";
import { BowlIcon, HomeIcon, SachetIcon, TrioIcon } from "./icons";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const reasons = [
  { icon: <TrioIcon />, title: "A complete trio", text: "Mixed Spices, Curry Powder and Thyme: three seasonings that work together across your everyday cooking." },
  { icon: <SachetIcon />, title: "Convenient sachets", text: "Packed in easy-to-use sachets that are ready to go into the pot whenever you cook, and also presented in cartons." },
  { icon: <BowlIcon />, title: "Made for the dishes you love", text: "From seasoned rice and spiced chicken to fish stew and spaghetti, Tastii fits right into your favourite meals." },
  { icon: <HomeIcon />, title: "Proudly from Kano", text: "Produced and packaged by Tastii Foods and Beverages Ltd in Kano State, Nigeria." },
];

export default function Why() {
  return (
    <section id="why" className="scroll-mt-16 py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-16 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <Reveal>
          <SectionHeading eyebrow="Why choose Tastii" title="Flavour that’s easy to reach for." intro="Tastii keeps seasoning simple: a focused range, packed for convenience, made to fit the way Nigeria cooks." />
          <div className="relative mt-10 hidden aspect-[4/5] max-w-sm overflow-hidden rounded-3xl shadow-xl ring-1 ring-ink/10 lg:block">
            <Image src={img.posterLight} alt="Tastii promotional artwork with Curry Powder, Mixed Spices, Thyme and a bowl of stew" fill placeholder="blur" sizes="384px" className="object-cover" />
          </div>
        </Reveal>

        <div className="grid grid-cols-1 content-start gap-5 sm:grid-cols-2">
          {reasons.map((r, i) => (
            <Reveal key={r.title} delay={i * 90}>
              <div className="h-full rounded-3xl bg-white p-7 shadow-sm ring-1 ring-ink/10 transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-8">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-brand-red/10 text-brand-red">{r.icon}</span>
                <h3 className="mt-6 font-display text-2xl font-semibold">{r.title}</h3>
                <p className="mt-3 leading-relaxed text-ink/70">{r.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
