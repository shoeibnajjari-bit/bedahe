# Bedahe — Static Prototype

A Persian RTL showcase website for a magician brand. This repository currently contains a static HTML/CSS/JavaScript prototype. It does not include a backend, database, payment gateway, authentication, or real form submission.

## Pages

- `index.html` — brand homepage: hero, about/resume carousel, booking/contact form mockup, Instagram-style video cards, YouTube-style video cards, newsletter and footer.
- `shop/index.html` — sample magic products catalog with category filters and text search. Each product points to a related course.
- `courses/index.html` — sample course catalog with related product links and sample lesson/video links.
- `admin/index.html` — visual-only admin dashboard with sample metrics, reservations, products and courses. It is not authenticated and must not be used for real administration.

## Assets and code

- `assets/css/style.css` — original homepage hero styles.
- `assets/css/sections.css` — homepage sections and responsive layouts.
- `assets/css/portal.css` — shared shop, academy and admin styles.
- `assets/js/main.js` — homepage mobile navigation.
- `assets/js/sections.js` — autoplay portfolio slider and demo form feedback.
- `assets/js/portal.js` — shop filters/search and demo admin interactions.
- `assets/images/hero-background.webp` — theater background.

## Run locally

Open `index.html` in a browser, or serve the repository root with any static HTTP server. Relative links are organized to work from the repository root.

## Libraries

- Bootstrap 5.3.9 RTL
- Font Awesome 6.7.2
- Vazir font

## Demo content warnings

All product/course prices, metrics, resume numbers, contact details, social URLs, video cards and form messages are placeholders. Replace them with approved real content before launch.

## Future deployment

The folders `shop/`, `courses/`, and `admin/` are currently paths on one static site. They can later be deployed behind separate subdomains with hosting/DNS routing, without making the current prototype depend on subdomains.
