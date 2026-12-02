import Image from "next/image";
import Header from "@/components/Header";
import Reveal from "@/components/Reveal";
import { enquiryHref, mapsUrl, navLinks, site } from "@/lib/site";

/* ---------- small inline icons ---------- */
const iconProps = {
  width: 26,
  height: 26,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};
const PhoneIcon = () => (
  <svg {...iconProps}>
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
  </svg>
);
const MailIcon = () => (
  <svg {...iconProps}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </svg>
);
const PinIcon = () => (
  <svg {...iconProps}>
    <path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </svg>
);
const TrioIcon = () => (
  <svg {...iconProps}>
    <circle cx="8" cy="9" r="4" />
    <circle cx="16" cy="9" r="4" />
    <circle cx="12" cy="16" r="4" />
  </svg>
);
const SachetIcon = () => (
  <svg {...iconProps}>
    <path d="M6 3h12v3l-1 1v10l1 1v3H6v-3l1-1V7L6 6Z" />
    <path d="M9 11h6M9 14h6" />
  </svg>
);
const BowlIcon = () => (
  <svg {...iconProps}>
    <path d="M3 11h18a9 9 0 0 1-18 0Z" />
    <path d="M9 7c0-1.5 1-1.5 1-3M14 7c0-1.5 1-1.5 1-3" />
  </svg>
);
const HomeIcon = () => (
  <svg {...iconProps}>
    <path d="m3 11 9-7 9 7" />
    <path d="M5 10v10h14V10" />
    <path d="M10 20v-6h4v6" />
  </svg>
);
const ArrowIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

/* ---------- data ---------- */
const products = [
  {
    id: "mixed-spices",
    no: "01",
    name: "Tastii Mixed Spices",
    short: "Mixed Spices",
    img: "/images/mixed-spices-sachets.jpg",
    alt: "Tastii Mixed Spices sachets arranged in front of the carton",
    blurb:
      "A full-bodied spice blend for your everyday cooking. Add a pinch to stews, soups and rice, and let every pot taste like a celebration.",
    panel: "bg-[#2b140e] text-cream",
    eyebrow: "text-brand-yellow",
    glow: "bg-brand-red/40",
    btn: "bg-brand-red text-white hover:bg-brand-red-dark",
    chip: "border-cream/25 text-cream/85",
    aspect: "aspect-[4/5]",
  },
  {
    id: "curry-powder",
    no: "02",
    name: "Tastii Curry Powder",
    short: "Curry Powder",
    img: "/images/curry-powder-carton.jpg",
    alt: "Tastii Curry Powder sachets in front of the carton",
    blurb:
      "A golden, aromatic staple for the kitchen. Stir it into rice, sauces and stews for colour and flavour in every spoonful.",
    panel: "bg-[#f7c531] text-ink",
    eyebrow: "text-brand-red",
    glow: "bg-white/50",
    btn: "bg-brand-red text-white hover:bg-brand-red-dark",
    chip: "border-ink/25 text-ink/80",
    aspect: "aspect-[4/3]",
  },
  {
    id: "thyme",
    no: "03",
    name: "Tastii Thyme",
    short: "Thyme",
    img: "/images/thyme-sachets.jpg",
    alt: "Tastii Thyme sachets scattered around the carton",
    blurb:
      "A classic herb seasoning for soups, stews, sauces and more. Simple to use, a little sprinkle goes into every pot.",
    panel: "bg-[#134f28] text-cream",
    eyebrow: "text-brand-yellow",
    glow: "bg-brand-green/50",
    btn: "bg-brand-yellow text-ink hover:bg-[#ffc929]",
    chip: "border-cream/25 text-cream/85",
    aspect: "aspect-[4/5]",
  },
];

const gallery = [
  { src: "/images/curry-rice.jpg", alt: "Yellow rice on a white platter, shown with Tastii Curry Powder and Mixed Spices", label: "Curry rice", cls: "col-span-2 row-span-2 md:col-start-1 md:row-start-1" },
  { src: "/images/dish-chicken.jpg", alt: "A bowl of spiced chicken", label: "Spiced chicken", cls: "md:col-start-3 md:row-start-1" },
  { src: "/images/dish-yellow-rice.jpg", alt: "A platter of seasoned yellow rice with vegetables", label: "Seasoned rice", cls: "md:col-start-4 md:row-start-1" },
  { src: "/images/fish-stew.jpg", alt: "A bowl of fish stew surrounded by Tastii sachets", label: "Fish stew", cls: "row-span-2 md:col-start-3 md:row-start-2" },
  { src: "/images/dish-fried-fish.jpg", alt: "A tray of seasoned fried fish", label: "Fried fish", cls: "md:col-start-4 md:row-start-2" },
  { src: "/images/dish-spaghetti.jpg", alt: "A bowl of spiced spaghetti", label: "Spiced spaghetti", cls: "md:col-start-4 md:row-start-3" },
];

const reasons = [
  { icon: <TrioIcon />, title: "A complete trio", text: "Mixed Spices, Curry Powder and Thyme: three seasonings that work together across your everyday cooking." },
  { icon: <SachetIcon />, title: "Convenient sachets", text: "Packed in easy-to-use sachets that are ready to go into the pot whenever you cook, and also presented in cartons." },
  { icon: <BowlIcon />, title: "Made for the dishes you love", text: "From seasoned rice and spiced chicken to fish stew and spaghetti, Tastii fits right into your favourite meals." },
  { icon: <HomeIcon />, title: "Proudly from Kano", text: "Produced and packaged by Tastii Foods and Beverages Ltd in Kano State, Nigeria." },
];

const marqueeItems = [
  site.tagline,
  "Mixed Spices",
  "Curry Powder",
  "Thyme",
  "Just a pinch and it’s magical",
];

/* ---------- page ---------- */
export default function Home() {
  return (
    <>
      <Header />
      <main>
        {/* HERO */}
        <section id="home" className="relative overflow-hidden pt-[72px]">
          <div aria-hidden className="pointer-events-none absolute -left-40 top-10 h-[34rem] w-[34rem] rounded-full bg-brand-yellow/25 blur-3xl" />
          <div aria-hidden className="pointer-events-none absolute -right-32 bottom-0 h-[28rem] w-[28rem] rounded-full bg-brand-red/10 blur-3xl" />

          <div className="relative mx-auto grid grid-cols-1 max-w-7xl items-center gap-14 px-5 pb-20 pt-10 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:pb-28 lg:pt-14">
            <div>
              <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white/60 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-ink/70">
                <span className="h-2 w-2 rounded-full bg-brand-green" />
                Spices from Kano, Nigeria
              </p>
              <h1 className="font-display text-[2.9rem] font-semibold leading-[1] tracking-tight sm:text-6xl lg:text-[5.4rem]">
                Just a pinch and it’s{" "}
                <em className="relative whitespace-nowrap font-semibold not-italic text-brand-red [font-style:italic]">
                  magical.
                  <svg aria-hidden viewBox="0 0 220 14" className="absolute -bottom-2 left-0 w-full text-brand-yellow" fill="none">
                    <path d="M3 9c40-8 80-8 110-4s70 4 104-2" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
                  </svg>
                </em>
              </h1>
              <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink/75">
                Tastii Mixed Spices, Curry Powder and Thyme: everyday seasonings made to bring more flavour to the dishes you love.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a href="#products" className="inline-flex items-center gap-2 rounded-full bg-brand-red px-7 py-4 font-bold text-white shadow-lg shadow-brand-red/25 transition hover:-translate-y-0.5 hover:bg-brand-red-dark">
                  Explore our products <ArrowIcon />
                </a>
                <a href="#contact" className="inline-flex items-center gap-2 rounded-full border-2 border-ink/80 px-7 py-[14px] font-bold transition hover:bg-ink hover:text-cream">
                  Contact us
                </a>
              </div>
              <ul className="mt-10 flex flex-wrap gap-2.5">
                {products.map((p) => (
                  <li key={p.id}>
                    <a href={`#${p.id}`} className="inline-block rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink/80 shadow-sm ring-1 ring-ink/10 transition hover:text-brand-red hover:ring-brand-red/40">
                      {p.short}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative mx-auto w-full max-w-md lg:max-w-none lg:pl-8">
              <div aria-hidden className="absolute -right-3 top-5 h-full w-full rounded-b-[2rem] rounded-t-[999px] bg-brand-red sm:-right-5 sm:top-7" />
              <div className="relative aspect-[4/5] overflow-hidden rounded-b-[2rem] rounded-t-[999px] shadow-2xl">
                <Image
                  src="/images/rice-chicken-range.jpg"
                  alt="Jollof-style yellow rice with fried chicken, shown with Tastii Curry Powder, Mixed Spices and Thyme sachets"
                  fill
                  priority
                  sizes="(min-width: 1024px) 40vw, 90vw"
                  className="object-cover"
                />
              </div>
              <div
                style={{ ["--rot" as string]: "-8deg" }}
                className="absolute -left-2 bottom-10 grid h-32 w-32 animate-float place-items-center rounded-full bg-brand-yellow p-4 text-center shadow-xl ring-4 ring-cream sm:-left-6 sm:h-36 sm:w-36"
              >
                <span className="font-display text-[0.95rem] font-semibold leading-tight text-ink sm:text-base">
                  Naturally Tastii, Every Time
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* MARQUEE */}
        <div className="overflow-hidden bg-brand-red py-4 text-white" aria-hidden>
          <div className="flex w-max animate-marquee whitespace-nowrap">
            {[0, 1].map((n) => (
              <div key={n} className="flex items-center">
                {[...marqueeItems, ...marqueeItems].map((t, i) => (
                  <span key={i} className="flex items-center font-display text-xl font-medium sm:text-2xl">
                    <span className="px-6">{t}</span>
                    <span className="text-brand-yellow">✦</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* ABOUT */}
        <section id="about" className="scroll-mt-16 py-24 sm:py-32">
          <div className="mx-auto grid grid-cols-1 max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-2 lg:gap-24">
            <Reveal>
              <div className="relative mx-auto max-w-md pb-10 lg:max-w-none lg:pr-10">
                <div className="relative aspect-[4/5] -rotate-2 overflow-hidden rounded-3xl shadow-2xl ring-1 ring-ink/10">
                  <Image
                    src="/images/poster-dark.jpg"
                    alt="Tastii promotional artwork: Just a pinch and it’s magical, with Curry Powder, Mixed Spices, Thyme and a plate of chicken stew"
                    fill
                    sizes="(min-width: 1024px) 40vw, 90vw"
                    className="object-cover"
                  />
                </div>
                <div className="absolute -bottom-2 right-0 h-40 w-40 rotate-3 overflow-hidden rounded-2xl border-[6px] border-cream shadow-xl sm:h-52 sm:w-52 lg:right-0">
                  <Image src="/images/curry-rice.jpg" alt="Curry rice made with Tastii" fill sizes="208px" className="object-cover" />
                </div>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-red">About Tastii</p>
              <h2 className="mt-4 font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl">
                Seasoning made for the Nigerian kitchen.
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-ink/75">
                {site.name} is a Nigerian food brand based in Kano State, producing spices for everyday cooking. Our range of Mixed Spices, Curry Powder and Thyme comes in convenient sachets, so adding flavour to your pot is quick and simple.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-ink/75">
                We believe good food starts with good seasoning. That is why we are committed to dependable quality and taste you can count on: naturally Tastii, every time.
              </p>
              <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-ink/10 pt-8">
                {[
                  ["3", "Signature spices"],
                  ["Kano", "Our home base"],
                  ["Sachets", "Easy to use"],
                ].map(([k, v]) => (
                  <div key={k}>
                    <dt className="font-display text-2xl font-semibold text-brand-red sm:text-4xl">{k}</dt>
                    <dd className="mt-1 text-sm font-medium text-ink/65">{v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </section>

        {/* PRODUCTS */}
        <section id="products" className="scroll-mt-16 bg-sand py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Reveal className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-red">Our products</p>
              <h2 className="mt-4 font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl">
                The Tastii range
              </h2>
              <p className="mt-5 text-lg text-ink/70">Three essential seasonings, each ready for the pot.</p>
            </Reveal>

            <div className="mt-16 space-y-8 sm:space-y-10">
              {products.map((p, i) => (
                <Reveal key={p.id}>
                  <article id={p.id} className={`scroll-mt-24 overflow-hidden rounded-[2rem] ${p.panel}`}>
                    <div className="grid items-center gap-10 p-6 sm:p-10 lg:grid-cols-2 lg:gap-16 lg:p-14">
                      <div className={`relative ${i % 2 ? "lg:order-2" : ""}`}>
                        <div aria-hidden className={`pointer-events-none absolute -inset-6 rounded-full blur-3xl ${p.glow}`} />
                        <div className={`group relative overflow-hidden rounded-3xl shadow-2xl ring-1 ring-black/10 ${p.aspect}`}>
                          <Image src={p.img} alt={p.alt} fill sizes="(min-width: 1024px) 45vw, 90vw" className="object-cover transition duration-700 group-hover:scale-105" />
                        </div>
                      </div>
                      <div>
                        <p className={`font-display text-lg font-semibold ${p.eyebrow}`}>{p.no}</p>
                        <h3 className="mt-2 font-display text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">{p.name}</h3>
                        <p className="mt-5 max-w-md text-lg leading-relaxed opacity-85">{p.blurb}</p>
                        <ul className="mt-6 flex flex-wrap gap-2.5">
                          {["Sachet packs", "Carton packs"].map((c) => (
                            <li key={c} className={`rounded-full border px-4 py-1.5 text-sm font-semibold ${p.chip}`}>{c}</li>
                          ))}
                        </ul>
                        <a href={enquiryHref(p.name)} className={`mt-9 inline-flex items-center gap-2 rounded-full px-7 py-4 font-bold transition hover:-translate-y-0.5 ${p.btn}`}>
                          Enquire about {p.short} <ArrowIcon />
                        </a>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* FOOD INSPIRATION */}
        <section id="inspiration" className="scroll-mt-16 bg-ink py-24 text-cream sm:py-32">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Reveal className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-yellow">Food inspiration</p>
              <h2 className="mt-4 font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl">
                Made for the dishes you love.
              </h2>
              <p className="mt-5 text-lg text-cream/70">
                Rice, chicken, fish, stew and spaghetti: see how Tastii spices show up in everyday cooking.
              </p>
            </Reveal>

            <div className="mt-14 grid auto-rows-[150px] grid-flow-dense grid-cols-2 gap-3 sm:auto-rows-[200px] md:grid-cols-4 md:gap-4 lg:auto-rows-[250px]">
              {gallery.map((g, i) => (
                <Reveal key={g.src} delay={(i % 3) * 90} className={g.cls}>
                  <figure className="group relative h-full w-full overflow-hidden rounded-2xl">
                    <Image src={g.src} alt={g.alt} fill sizes="(min-width: 768px) 25vw, 50vw" className="object-cover transition duration-700 group-hover:scale-105" />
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
                  <a href="#products" className="mt-5 inline-flex w-fit items-center gap-2 font-bold text-brand-yellow hover:underline">
                    Meet the spices <ArrowIcon />
                  </a>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* WHY CHOOSE */}
        <section id="why" className="scroll-mt-16 py-24 sm:py-32">
          <div className="mx-auto grid grid-cols-1 max-w-7xl gap-16 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <Reveal>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-red">Why choose Tastii</p>
              <h2 className="mt-4 font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl">
                Flavour that’s easy to reach for.
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-ink/75">
                Tastii keeps seasoning simple: a focused range, packed for convenience, made to fit the way Nigeria cooks.
              </p>
              <div className="relative mt-10 hidden aspect-[4/5] max-w-sm overflow-hidden rounded-3xl shadow-xl ring-1 ring-ink/10 lg:block">
                <Image src="/images/poster-light.jpg" alt="Tastii promotional artwork with Curry Powder, Mixed Spices, Thyme and a bowl of stew" fill sizes="380px" className="object-cover" />
              </div>
            </Reveal>

            <div className="grid content-start gap-5 sm:grid-cols-2">
              {reasons.map((r, i) => (
                <Reveal key={r.title} delay={i * 90}>
                  <div className="h-full rounded-3xl bg-white p-7 shadow-sm ring-1 ring-ink/8 transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-8">
                    <span className="grid h-14 w-14 place-items-center rounded-2xl bg-brand-red/10 text-brand-red">{r.icon}</span>
                    <h3 className="mt-6 font-display text-2xl font-semibold">{r.title}</h3>
                    <p className="mt-3 leading-relaxed text-ink/70">{r.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="scroll-mt-16 bg-brand-red py-24 text-white sm:py-32">
          <div className="mx-auto grid grid-cols-1 max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <Reveal>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-yellow">Contact us</p>
              <h2 className="mt-4 font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl">
                Let’s talk spices.
              </h2>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-white/85">
                Questions or enquiries about Tastii products? Our customer care team is just a call or an email away.
              </p>
              <div className="mt-9 flex flex-wrap gap-4">
                <a href={site.phones[0].href} className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 font-bold text-brand-red transition hover:-translate-y-0.5 hover:bg-cream">
                  <PhoneIcon /> Call now
                </a>
                <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 rounded-full border-2 border-white/80 px-7 py-[14px] font-bold transition hover:bg-white hover:text-brand-red">
                  <MailIcon /> Send an email
                </a>
              </div>
            </Reveal>

            <div className="space-y-4">
              <Reveal>
                <div className="flex gap-5 rounded-3xl bg-white p-6 text-ink shadow-xl sm:p-8">
                  <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-brand-red/10 text-brand-red"><PhoneIcon /></span>
                  <div>
                    <h3 className="font-display text-xl font-semibold">Customer care</h3>
                    <ul className="mt-2 space-y-1">
                      {site.phones.map((p) => (
                        <li key={p.href}>
                          <a href={p.href} className="text-xl font-bold hover:text-brand-red sm:text-2xl">{p.display}</a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
              <Reveal delay={80}>
                <div className="flex gap-5 rounded-3xl bg-white p-6 text-ink shadow-xl sm:p-8">
                  <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-brand-red/10 text-brand-red"><MailIcon /></span>
                  <div className="min-w-0">
                    <h3 className="font-display text-xl font-semibold">Email</h3>
                    <a href={`mailto:${site.email}`} className="mt-2 block break-words text-lg font-bold hover:text-brand-red sm:text-xl">{site.email}</a>
                  </div>
                </div>
              </Reveal>
              <Reveal delay={160}>
                <div className="flex gap-5 rounded-3xl bg-white p-6 text-ink shadow-xl sm:p-8">
                  <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-brand-red/10 text-brand-red"><PinIcon /></span>
                  <div>
                    <h3 className="font-display text-xl font-semibold">Visit us</h3>
                    <address className="mt-2 text-lg font-semibold not-italic leading-snug">
                      {site.addressLines.map((l) => (<span key={l} className="block">{l}</span>))}
                    </address>
                    <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 font-bold text-brand-red hover:underline">
                      Get directions <ArrowIcon />
                    </a>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-ink text-cream/80">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-[1.3fr_0.7fr_1fr]">
            <div>
              <Image src="/images/logo.png" alt="Tastii Foods logo" width={640} height={488} className="h-16 w-auto" />
              <p className="mt-5 font-display text-xl font-semibold text-cream">{site.name}</p>
              <p className="mt-2 text-cream/60">{site.tagline}</p>
            </div>
            <nav aria-label="Footer">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-yellow">Explore</p>
              <ul className="mt-4 space-y-2.5">
                {navLinks.map((l) => (
                  <li key={l.href}><a href={l.href} className="hover:text-white">{l.label}</a></li>
                ))}
              </ul>
            </nav>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-yellow">Customer care</p>
              <ul className="mt-4 space-y-2.5">
                {site.phones.map((p) => (
                  <li key={p.href}><a href={p.href} className="hover:text-white">{p.display}</a></li>
                ))}
                <li><a href={`mailto:${site.email}`} className="break-words hover:text-white">{site.email}</a></li>
                <li className="pt-1 leading-snug text-cream/65">{site.address}.</li>
              </ul>
            </div>
          </div>
          <div className="mt-14 border-t border-white/10 pt-6 text-sm text-cream/55">
            © 2026 {site.name}. All rights reserved.
          </div>
        </div>
      </footer>
    </>
  );
}
