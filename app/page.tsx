import About from "@/components/About";
import Contact from "@/components/Contact";
import Distributor from "@/components/Distributor";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Inspiration from "@/components/Inspiration";
import Products from "@/components/Products";
import WhatsAppButton from "@/components/WhatsAppButton";
import Why from "@/components/Why";
import { site } from "@/lib/site";

const marqueeItems = [
  site.tagline,
  "Mixed Spices",
  "Curry Powder",
  "Thyme",
  "Just a pinch and it’s magical",
];

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />

        {/* Brand band */}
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

        <About />
        <Products />
        <Inspiration />
        <Why />
        <Distributor />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
