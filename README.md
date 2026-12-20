# Pest Control Services

> **A Pest-Free Home... A Healthier Life.**

A modern, responsive, frontend-only website for **Pest Control Services** in Hyderabad. The main goal is to turn visitors into customers through **WhatsApp enquiries** and **direct phone calls**.

## Tech Stack

- React 18 + Vite + TypeScript
- Tailwind CSS
- Framer Motion
- Three.js + React Three Fiber
- Lucide React (icons)

## Features

- Floating WhatsApp button with a pre-filled message
- Click-to-call buttons (`tel:` links)
- A WhatsApp enquiry button on every service card
- 3D hero section with static fallback for mobile and low-performance devices
- Lazy loading and code splitting
- SEO: meta tags, Open Graph, LocalBusiness structured data, sitemap, robots.txt
- No backend, no database, no login: enquiries go through WhatsApp and calls only

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev

# 3. Create a production build
npm run build

# 4. Preview the production build locally
npm run preview
```

## Project Structure

```text
public/            Static files (logo, images, 3D models)
src/
  components/      Reusable UI pieces (Navbar, Footer, buttons, cards)
  sections/        Page sections (Hero, About, Services, Pricing, FAQ...)
  three/           3D components (house, technician, shield)
  data/            Editable content (services, pricing, testimonials, FAQ)
  config/          business.ts - central business details
  hooks/           Custom React hooks
  utils/           Helper functions (WhatsApp link builder)
```

## How to Update Business Details

All contact details live in one file:

```text
src/config/business.ts
```

Change the phone number, WhatsApp number, email, address, timings and social links there. The whole website updates automatically.

## How to Update Prices

Edit `src/data/pricing.ts`. Every price is a plain editable value. Please only enter prices the business has confirmed.

## Deploy on Vercel

1. Push this project to GitHub.
2. Go to [vercel.com](https://vercel.com) and click **Add New > Project**.
3. Import your GitHub repository.
4. Vercel detects Vite automatically:
   - Build command: `npm run build`
   - Output directory: `dist`
5. Click **Deploy**.

## Before Going Live Checklist

- [ ] Update the phone and WhatsApp numbers in `src/config/business.ts`
- [ ] Replace `https://your-domain.com/` in `index.html` and `public/sitemap.xml`
- [ ] Replace the placeholder phone number in the structured data in `index.html`
- [ ] Add a real `favicon.ico`
- [ ] Confirm all prices in `src/data/pricing.ts`
- [ ] Replace sample testimonials with real customer feedback only

## License

All rights reserved by Pest Control Services.