# Tastii Foods and Beverages Ltd: website

Next.js + TypeScript + Tailwind CSS. Frontend only (no backend, payments or ordering).

## Run
```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Where things live
- `lib/site.ts`: company name, phone numbers, email, address, WhatsApp number and message templates, nav links, "Company at a glance" facts
- `components/`: one file per section (Hero, About, Products, Inspiration, Why, Distributor, Contact, Footer) plus Header, WhatsAppButton, Reveal
- `lib/images.ts`: image registry (static imports with blur placeholders)
- `public/images/`: the owner's supplied photos and logo
- `app/layout.tsx`: SEO metadata, social sharing tags, structured data; `app/opengraph-image.jpg`, `app/icon.png`, `app/favicon.ico`, `app/apple-icon.png`

## Adding company information later
Open `lib/site.ts` and add verified items to `aboutExtra` (title + text). They appear in the About section automatically.

## SEO / domain
Set `NEXT_PUBLIC_SITE_URL` (e.g. `https://www.yourdomain.com`) in Vercel once a custom domain is connected. Until then the Vercel production URL is used.

## Confirm with the owner before launch
- Tagline spelling: poster says "Naturally Tastii, Every Time", sachets say "Naturally Tasty, Every Time".
- Only +2349073170718 is linked to WhatsApp (confirmed). The second number is call-only.
- Product descriptions are general (no ingredients, sizes, prices, certifications or health claims).
- Dish captions (e.g. "Spiced chicken", "Fish stew") are based on the photos.
