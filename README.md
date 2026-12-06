# Orca Water Co website (orcawaterusa.com)

A rebuild of the live site at https://www.orcawaterusa.com, made from the live pages on Dec 5, 2026.
Same pages, wording, layout, colors (Tailwind) and scripts. Built with Astro + Tailwind CSS v4.

## Run it

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # static site in dist/
```

`dist/` is already built in this folder, so it can be uploaded to any static host as-is.
On Vercel, import the folder or repo and it detects Astro automatically.

## Where things are

| What | Where |
| --- | --- |
| Page bodies (one file per page, English and Spanish) | `src/content/*.html`. Line 1 holds the page title, description and structured data. |
| Header menu, footer, mobile call bar (both languages) | `src/components/Nav.astro`, `src/components/Footer.astro`, text in `src/data/i18n.ts` |
| `<head>` tags, business schema, Google Analytics, Meta Pixel | `src/layouts/Layout.astro` |
| Brand colors, buttons, shared styles | `src/styles/global.css` |
| GoHighLevel lead forms (homepage EN/ES, trade page) | `src/data/forms.ts`: paste each embed code there |
| Logos, product photos, hero video, product PDFs | `public/images`, `public/videos`, `public/infosheets` |

## Lead forms (GoHighLevel)

The old forms posted to a server script that wasn't recoverable, so they're replaced with GoHighLevel slots.
Open `src/data/forms.ts` and paste each GoHighLevel embed code into `contact`, `contact-es` (optional, falls back to the English form) and `trade`, then rebuild.
The "Orca Water Co Website Form" is installed in all three slots (Spanish homepage reuses it). If a slot is emptied, that spot shows a call/email box. In GoHighLevel, set each form's redirect to `/thank-you/` (or `/es/thank-you/`) so the existing thank-you pages and conversion tracking keep working.

## Product photos

The Orca-branded product renders (7-stage RO, single-tank softener, softener + carbon, salt-free conditioner, carbon filter, city-water dual tank, iron & sulfur system) replace the old Honest Water Co images in `public/images/products/orca-*.webp`. They also fill the empty dual-tank image on the trade page. Still on the old photos: Complete Home System, Well Water Dual Tank, 5-Stage RO, UV sterilizer and pre-sediment filter.

To add a page, drop a new `.html` file in `src/content/` with the same meta line at the top.

## Known issues copied from the live site (to fix in phase 2)

- **Gallery photos are gone.** All 30 gallery photos load from orcablue.com, which is now a parked domain listed for sale. The originals are needed to restore the gallery.
- **Most Spanish pages don't exist.** Only 7 Spanish pages exist (home, products, privacy, terms, warranty, thank-you), but the Spanish menu and footer link to about 25 more (cities, gallery, trade, resources, product pages), which 404.
- **Header "Contact Us" button does nothing on 26 pages.** It links to `#contact`, which only exists on the homepage and some product pages.
- **Missing files:** `/images/og-image.png` (link preview image for Facebook, texts, etc.) and `/images/water-pattern.svg` (background pattern on gallery and trade).
- **Google Analytics uses the placeholder ID `G-XXXXXXXXXX`,** so no traffic is tracked. The Meta Pixel (1732909397972490) is real and kept.
- **`/products/tankless-ro/`** is an unlisted copy of the 7-stage RO page.
- **Text issues spotted:** Terms of Service says disputes go to "Wake County, Texas" (Wake County is in North Carolina; Houston is Harris County). "Houston–Conroe–Sugar Land Houston Metro" repeats "Houston". Several product descriptions end with ". lifetime warranty." in lowercase. Spanish terms say "recurrenter" (typo), the Spanish warranty has the English word "remainder", and the Spanish footer leaves "Reverse Osmosis" and "Pre-Filters" in English.
- **Fixed already:** the empty dual-tank image on the trade page; the broken `/api/submit/` forms (now GoHighLevel slots). Owner names (and the owner schema, which used a leftover `#elvis-cueva` ID) are removed site-wide for privacy; installs are described as done by "our own team".
