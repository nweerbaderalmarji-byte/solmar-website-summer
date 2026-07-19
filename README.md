# SOLMAR — Postcards from Summer

A complete responsive front-end starter for SOLMAR, built with Next.js, React, TypeScript, Tailwind CSS and Framer Motion.

## Sitemap
- `/en` and `/ar` — localized homepage
- `/[locale]/collections/all`
- `/[locale]/collections/men`
- `/[locale]/collections/women`
- `/[locale]/collections/accessories`
- `/[locale]/products/[slug]`
- `/[locale]/cart`
- `/[locale]/account`

## Design system
Warm ivory paper base, faded Mediterranean blue, cobalt, sea-glass, terracotta, olive, espresso and sand. English headings use a high-contrast system serif; body/navigation use a clean sans-serif. Arabic uses the browser's best available Arabic font stack and RTL direction at the locale layout level. For production, add licensed Arabic fonts such as Noto Naskh Arabic or IBM Plex Sans Arabic through `next/font`.

## Install
```bash
npm install
npm run dev
```
Open `http://localhost:3000`.

## Replace images
All placeholders are in `public/images/`:
- Hero: `public/images/editorial/hero.svg` — recommended 16:9, at least 2400×1350
- Male campaign: `public/images/editorial/male-lifestyle.svg` — 3:2 or 16:9
- Products: `public/images/products/` — 4:5, recommended 1600×2000
- Destinations: `public/images/destinations/` — 4:3
- Journal: `public/images/journal/` — 4:5

Keep the same filenames or update `image` in `data/products.ts`.

## Edit products and prices
Edit `data/products.ts`. Prices are numeric KWD values and automatically display with three decimals. Product copy is stored in English and Arabic.

## Edit translations
Edit `messages/en.json` and `messages/ar.json`. The Arabic layout automatically switches to RTL and does not mirror imagery or the SOLMAR wordmark.

## Replace logo
The temporary SOLMAR text wordmark is in `components/Header.tsx` and `components/Footer.tsx`. Replace it with `next/image` and save the logo under `public/brand/solmar-logo.svg`.

## Commerce backend
The current cart is front-end state only. Recommended options:
1. Shopify Storefront API / Hydrogen-compatible headless setup
2. Medusa
3. Saleor
4. Custom Kuwait-focused backend

Replace `StoreProvider` with backend cart mutations and fetch product inventory/pricing from the selected platform. Add authentication to `/account`, persistent wishlist, saved addresses, order history and checkout sessions.

## KNET and payment methods
No payment connection is claimed or included. Configure payments only after choosing a licensed payment gateway/acquirer that supports Kuwait. Common integration architecture:
1. Create a server-side checkout endpoint.
2. Validate cart prices and stock on the server.
3. Create a payment session with the selected gateway.
4. Redirect to hosted KNET/card checkout or use the provider SDK.
5. Verify the signed callback/webhook server-side.
6. Create the order only after verified payment success.
7. Never store card data in this front end.

Search for `PAYMENT INTEGRATION PLACEHOLDER` and cart/checkout notes when wiring the provider. Apple Pay availability depends on the chosen gateway and merchant setup.

## Editable business details
Update:
- Instagram URL: footer/social components
- Email and WhatsApp: future Contact page or footer
- Delivery rules and free-delivery threshold: cart page/backend
- Returns, size guide, care guide, FAQ and legal policies: add static routes or CMS entries
- Currency: `lib/utils.ts`

## Accessibility and mobile
The starter includes semantic headings, alt text, focus-visible styling, large mobile tap targets, reduced-motion support, two-column mobile product grids, RTL handling, a mobile menu, cart drawer and sticky mobile add-to-cart.

## Production checklist
- Replace all placeholder images and alt text
- Add real logo and licensed fonts
- Connect CMS/commerce backend
- Add inventory and variant IDs
- Add server-side checkout/payment provider
- Add analytics, cookie consent and legal pages
- Test Arabic copy with a native editor
- Run Lighthouse and cross-device testing
