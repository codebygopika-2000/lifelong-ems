# LIFE LONG Emergency Medical Service – Website

Official website for **LIFE LONG Emergency Medical Service**, MCH, Parippally, Kollam, Kerala.
24/7 ICU, NICU, PICU, AC, Non-AC and basic ambulances, interstate emergency transportation and mobile mortuary.

Built with **React + Vite**, **Tailwind CSS**, **Framer Motion** and **Lucide** icons.

## Features

- Sticky navigation with an emergency contact strip, active-section highlight and a mobile slide-in menu
- Animated hero with Call Now, WhatsApp Enquiry and Book an Ambulance buttons, plus a 24/7 pulse indicator
- Service cards. Each **Enquire Now** opens WhatsApp with the service name pre-filled
- Our Ambulances section and gallery with lightbox (keyboard: ← → Esc)
- Enquiry form with validation. Opens WhatsApp to **7356241223** (WhatsApp number) with all details formatted, and clearly tells the visitor to press **Send** in WhatsApp (no fake "booking confirmed")
- Click-to-call for all numbers: 8547486300 (primary call number), 7356241223, 9072341710
- Instagram links to [@lifelong_emergency__](https://www.instagram.com/lifelong_emergency__/)
- FAQ, Google Maps embed and directions link, footer with tagline
- Floating call and WhatsApp buttons (desktop), bottom Call/WhatsApp bar (mobile)
- SEO meta tags and `EmergencyService` structured data; respects "reduce motion"

## Run locally

Requires Node.js 18+.

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
npm run preview   # preview the production build
```

## Deploy

**GitHub Pages (already set up):** `.github/workflows/deploy.yml` builds and deploys on every push to `main`.
One-time setup: repository **Settings → Pages → Source: GitHub Actions**.
The site will be at `https://<github-user>.github.io/<repo-name>/`.

**Netlify / Vercel:** import the repository. Build command `npm run build`, output folder `dist`.
For a custom domain (e.g. `lifelongems.in`), add it in the host's domain settings.

## Editing content

All business details (phone numbers, WhatsApp number, address, Instagram, services, FAQs) live in
[`src/data/site.js`](src/data/site.js). Change them there and the whole site updates.

## Photos

Photos in `public/images/fleet/` are real LIFE LONG photographs (WebP, resized, location metadata removed).
business card (originals in `reference/`), so they show the real vehicles but at low resolution.
No third-party ambulance photos are used.

To add better photos:

1. Put the images in `public/images/` (landscape JPG, about 1600px wide, under 300 KB).
2. Add them to the `PHOTOS` list in `src/components/Gallery.jsx`.
3. Remove the matching "Photo coming soon" item from `PLACEHOLDERS` in the same file.

To use a new photo as the hero image, update the `src` values in `src/components/Hero.jsx`.

## Content notes

- **Testimonials:** not included, because there are no verified reviews yet. Add real customer reviews (e.g. from Google) later.
- **Instagram:** the site links to the profile. It does not show a live feed, because showing one requires Instagram's API.
- **Map:** shows a search for "Medical College Hospital, Parippally, Kollam". No exact street address or coordinates were invented.
