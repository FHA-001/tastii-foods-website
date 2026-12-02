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

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  site.address,
)}`;

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Products", href: "#products" },
  { label: "Inspiration", href: "#inspiration" },
  { label: "Why Tastii", href: "#why" },
  { label: "Contact", href: "#contact" },
];

export const enquiryHref = (product: string) =>
  `mailto:${site.email}?subject=${encodeURIComponent(
    `Enquiry about ${product}`,
  )}`;
