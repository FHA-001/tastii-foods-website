export const site = {
  name: "TASTII FOODS AND BEVERAGES LTD",
  shortName: "Tastii Foods",
  tagline: "Naturally Tastii, Every Time",
  phones: [
    { display: "+234-9073170718", href: "tel:+2349073170718" },
    { display: "09064395828", href: "tel:+2349064395828" },
  ],
  email: "tastiifoodsandbeverages@gmail.com",
  addressLines: [
    "No. 72 Agalawa Road,",
    "Wangara-Hawan Dawaki,",
    "Kumbotso LGA, Kano State, Nigeria.",
  ],
  address:
    "No. 72 Agalawa Road, Wangara-Hawan Dawaki, Kumbotso LGA, Kano State, Nigeria",
};

/* ---------- WhatsApp (confirmed customer care number: +2349073170718) ---------- */
export const whatsappNumber = "2349073170718";

export const waLink = (message: string) =>
  `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

export const waProduct = (productName: string) =>
  waLink(`Hello Tastii Foods, I would like to enquire about ${productName}.`);

export const waGeneral = waLink(
  "Hello Tastii Foods, I would like to make an enquiry.",
);

export const waDistributor = waLink(
  "Hello Tastii Foods, I am a retailer/distributor and I would like to enquire about Tastii products.",
);

/* ---------- Links ---------- */
export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  site.address,
)}`;

export const mailtoHref = (subject?: string) =>
  `mailto:${site.email}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`;

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Products", href: "#products" },
  { label: "Inspiration", href: "#inspiration" },
  { label: "Why Tastii", href: "#why" },
  { label: "Distributors", href: "#distributors" },
  { label: "Contact", href: "#contact" },
];

/* ---------- About: verified facts only ---------- */
export const companyFacts = [
  { label: "Company", value: site.name },
  { label: "Based in", value: "Kano State, Nigeria" },
  { label: "Our range", value: "Mixed Spices, Curry Powder, Thyme" },
  { label: "Customer care", value: site.phones[0].display },
];

/**
 * Room for more company information. When the owner supplies verified details
 * (company story, year established, mission, etc.), add them here and they
 * appear automatically in the About section. Leave empty until then.
 */
export const aboutExtra: { title: string; text: string }[] = [];
