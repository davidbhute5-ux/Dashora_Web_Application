# Dashora

Dashora is a polished, responsive quick-commerce storefront for neighbourhood groceries and everyday essentials. It is a frontend-only MVP for demonstrating a 10-minute delivery shopping experience.

## Application overview

Browse 30 everyday grocery products, filter by eight categories, search instantly, and add items to a cart that persists in the browser. The demo checkout validates a delivery name, Indian mobile number, and address, then displays a sample order confirmation. No payment, account, API key, or real delivery is involved.

## Technology

- React 19 and JavaScript
- Vite
- React Router
- Custom responsive CSS
- Framer Motion
- Lucide React
- Browser localStorage for the cart

Product photography is loaded from Unsplash; emoji fallbacks keep product cards usable if an image cannot be loaded.

## Project structure

```text
src/
  components/       Shared header, footer, hero, category, product and cart UI
  context/          Persistent shopping cart state
  data/             Local product and category catalog
  pages/            Home, checkout and order confirmation routes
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
- Validated demo checkout and order confirmation with a generated ID
- Responsive layout and reduced-motion support

## MVP limitations

The location, delivery estimate, contact details, inventory, and order are illustrative. There is no authentication, backend, payment processing, live stock, real order placement, or delivery tracking. External product photos require an internet connection.

## Future roadmap

Keep future work isolated in feature branches: user authentication, backend APIs and database, admin and inventory dashboard, order tracking, payment integration, recommendations, and delivery management.

Suggested workflow:

```bash
git switch -c feature/user-authentication
# implement and validate one feature
git switch main
git merge feature/user-authentication
```
