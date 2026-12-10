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

Install Node.js 20.19+ or 22.12+, then run:

```bash
npm install
npm run dev
```

Vite prints the local URL (typically `http://localhost:5173`). Create a production build with:

```bash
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
- Validated demo checkout and order confirmation with a generated ID
- Responsive layout and reduced-motion support

## MVP limitations

The location, delivery estimate, contact details, inventory, and order are illustrative. Accounts are local to this browser and are not protected by a server; password hashes use a per-account salt and PBKDF2, but this demo is not production authentication. There is no backend, password reset, payment processing, live stock, real order placement, or delivery tracking. External product photos require an internet connection.

## Future roadmap

The `userauth` branch adds browser-only registration, sign-in, and profiles. Future work can replace the local demo authentication with a backend and secure server sessions, then add an admin and inventory dashboard, order tracking, payment integration, recommendations, and delivery management.

Suggested workflow:

```bash
git switch -c feature/backend-api
# implement and validate one feature
git switch main
git merge feature/backend-api
```
