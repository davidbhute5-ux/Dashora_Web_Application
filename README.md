# Dashora

Dashora is a polished, responsive quick-commerce storefront for neighbourhood groceries and everyday essentials. It is a frontend-only MVP for demonstrating a 10-minute delivery shopping experience.

## Application overview

Browse 30 everyday grocery products, filter by eight categories, search instantly, and add items to a cart that persists in the browser. Customers can create a demo account, sign in, and edit profile details that prefill checkout. The checkout creates a sample order confirmation; no payment, backend account, API key, or real delivery is involved.

## Technology

- React 19 and JavaScript
- Vite
- React Router
- Custom responsive CSS
- Framer Motion
- Lucide React
- Browser localStorage for the cart
- Web Crypto API (PBKDF2) for browser-local demo password verifiers

Product photography is loaded from Unsplash; emoji fallbacks keep product cards usable if an image cannot be loaded.

## Project structure

```text
src/
  components/       Shared header, footer, hero, category, product and cart UI
  context/          Persistent cart and local demo-authentication state
  data/             Local product and category catalog
  pages/            Home, account, profile, checkout and confirmation routes
  utils/            Currency formatting
  App.jsx
  main.jsx
  styles.css
index.html
vite.config.js
```

## Run locally

Install Node.js 20.19+ or 22.12+, then run the API and frontend in separate terminals from the `Dashora` directory:

```bash
npm install
npm run api
```

In another terminal:

```bash
npm run dev
```

The API listens on `http://127.0.0.1:3001`; Vite proxies `/api` requests to it and prints the storefront URL (typically `http://localhost:5173`). API data is persisted in the ignored `server/data/store.json` file. The local admin dashboard is at `/admin`; its development key is `dashora-local-admin`. Set `DASHORA_ADMIN_KEY` before starting the API to override it.

Run the API tests and create a production build with:

```bash
npm test
npm run build
```

## MVP features

- Original Dashora branding and responsive storefront
- Search by product name, detail, or category
- Interactive category selection and empty search state
- 30 local sample products with product imagery and fallback visuals
- Quantity controls, item removal, subtotal, delivery fee, and total
- Cart saved in localStorage
- Demo registration, sign-in, protected profile, and editable customer details
- Product and inventory REST API with persisted catalogue data
- Admin catalogue, inventory, and order-status management at `/admin`
- Validated checkout that creates persisted orders and adjusts inventory
- Protected admin API routes using a local development key
- Responsive layout and reduced-motion support

## MVP limitations

The location, delivery estimate, and order fulfilment are illustrative. Customer accounts are local to this browser and are not protected by a server; password hashes use a per-account salt and PBKDF2, but this demo is not production authentication. The admin key and JSON file are for local development only and are not suitable for production deployment. There is no password reset, payment processing, or delivery tracking. External product photos require an internet connection.

## Future roadmap

The `feature/backend-api` branch adds the local product/inventory API and admin order/catalogue dashboard. Future work can replace the local demo authentication and shared admin key with secure server sessions and role-based access, then add payment integration, recommendations, and delivery management.

Suggested workflow:

```bash
git switch main
git merge feature/backend-api
```
