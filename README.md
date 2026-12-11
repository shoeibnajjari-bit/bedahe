# Bedahe — Static Prototype

A Persian RTL showcase website for a magician brand. This repository currently contains a static HTML/CSS/JavaScript prototype. It does not include a backend, database, payment gateway, authentication, or real form submission.

## Pages

- `index.html` — brand homepage: hero, about/resume carousel, booking/contact form mockup, Instagram-style video cards, YouTube-style video cards, newsletter and footer.
- `shop/index.html` — sample magic products catalog with category filters, text search, sample photos and add-to-hat controls.
- `shop/product.html` — reusable product detail page with add-to-hat action.
- `shop/product.html` — responsive product detail template; `?id=` selects one of the sample products.
- `courses/index.html` — sample course catalog with related product links and lesson detail links.
- `courses/lesson.html` — responsive lesson/video detail template; `?id=` selects a sample lesson.
- `admin/index.html` — visual-only admin dashboard with sample metrics, reservations, products and courses. It is not authenticated and must not be used for real administration.

## Assets and code

- `assets/css/style.css` — original homepage hero styles.
- `assets/css/sections.css` — homepage sections and responsive layouts.
- `assets/css/portal.css` — shared navigation, footer, responsive layouts, shop, academy, admin and detail-page styles.
- `assets/js/main.js` — homepage mobile navigation.
- `assets/js/sections.js` — autoplay portfolio slider and demo form feedback.
- `assets/js/portal.js` — responsive navigation, shop filters/search, localStorage-backed Magic Hat cart, product/lesson detail rendering and demo admin interactions.
- `assets/images/hero-background.webp` — theater background.

## Navigation and responsive behavior

- Public pages share the same brand navigation and footer; the admin preview retains its dashboard sidebar plus the shared site navigation.
- The shared navigation collapses into an accessible mobile menu on narrow screens.
- Product detail examples: `shop/product.html?id=bicycle`, `?id=coin`, `?id=rope`, `?id=case`, `?id=pad`, `?id=stand`.
- Lesson detail examples: `courses/lesson.html?id=cardistry`, `?id=coin`, `?id=stage`.
- The Magic Hat cart supports adding/removing items, quantity changes, totals and local browser persistence; it is not connected to orders or payments.
- These detail templates render demo content in the browser; they do not load products or lessons from a database.

## Run locally

Open `index.html` in a browser, or serve the repository root with any static HTTP server. Relative links are organized to work from the repository root.

## Libraries

- Bootstrap 5.3.9 RTL
- Font Awesome 6.7.2
- Vazir font

## Demo content warnings

All product/course prices, product photos, metrics, resume numbers, contact details, social URLs, video cards and form messages are placeholders. The homepage hero no longer shows the Education CTA; Education remains accessible from navigation. The product catalog includes six add-to-hat actions, and the Magic Hat cart is stored locally in the browser. Replace them with approved real content before launch.

## Future deployment

The folders `shop/`, `courses/`, and `admin/` are currently paths on one static site. They can later be deployed behind separate subdomains with hosting/DNS routing, without making the current prototype depend on subdomains.
