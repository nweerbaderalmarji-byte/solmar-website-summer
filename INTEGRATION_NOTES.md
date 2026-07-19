# Integration map

- `data/products.ts`: temporary catalogue, prices, variants and localized descriptions.
- `components/StoreProvider.tsx`: replace local state with real cart API.
- `app/[locale]/cart/page.tsx`: connect checkout button to a server-created checkout session.
- `app/[locale]/account/page.tsx`: connect authentication and customer data.
- `messages/*.json`: localized interface copy.
- `public/images/`: all replaceable imagery.

## PAYMENT INTEGRATION PLACEHOLDER
Implement payment on the server, never directly in the browser. Add environment variables only to `.env.local`, never commit secret keys.
