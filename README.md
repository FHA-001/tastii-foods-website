# Tastii Foods and Beverages Ltd: sample website

Next.js + TypeScript + Tailwind CSS. Frontend only (no backend, payments or ordering).

## Run
```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Where things live
- `app/page.tsx`: all sections (Hero, About, Products, Food Inspiration, Why Tastii, Contact, Footer)
- `lib/site.ts`: brand name, phone numbers, email, address, nav links
- `components/Header.tsx`: responsive navigation; `components/Reveal.tsx`: scroll animations
- `public/images/`: the owner's supplied photos (optimised) and logo

## Confirm with the owner before launch
- Tagline spelling: the poster says "Naturally Tastii, Every Time", the sachets say "Naturally Tasty, Every Time".
- Product descriptions are deliberately general (no ingredients, sizes, prices, certifications or health claims).
- The Thyme carton shows a "100% Natural" mark; it is not repeated in the copy until the owner confirms the wording.
- Dish captions (e.g. "Spiced chicken", "Fish stew") are based on the photos; correct them if the owner names the dishes.
