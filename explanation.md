# Joyce Creations Website Explanation

This project is a single, elegant landing page built to present Joyce Creations as a premium bridal and handmade accessories brand.

## Website Structure

The homepage flows in this order:

1. Header
2. Hero section
3. About section
4. Featured products
5. Gallery
6. Why choose us
7. Testimonials
8. Call to action
9. Contact section
10. Footer

This structure keeps the site simple for visitors and focused on conversion.

## File Breakdown

### `src/app/layout.tsx`
This is the global app shell. It sets up the fonts, metadata, and shared HTML/body structure for the whole site.

### `src/app/page.tsx`
This is the main homepage. It contains the section order, page copy, product cards, testimonials, contact details, and footer content.

### `src/app/globals.css`
This file controls the site-wide visual styling such as background colors, scroll behavior, and base theme details.

### `tailwind.config.ts`
This config extends Tailwind with the brand colors, shadows, fonts, and animation settings used across the site.

### `postcss.config.mjs`
This enables Tailwind and Autoprefixer to process the CSS correctly.

### `eslint.config.mjs`
This sets up ESLint rules so the code stays clean and consistent.

### `package.json`
This lists the dependencies and scripts such as `npm run dev`, `npm run build`, and `npm run lint`.

### `src/components/site-header.tsx`
This is the top navigation bar with the logo area, section links, and WhatsApp button.

### `src/components/section-heading.tsx`
This is a reusable title block used for section headings throughout the page.

### `src/components/reveal.tsx`
This adds the subtle scroll animation that reveals sections as the user moves down the page.

### `src/components/ui/button.tsx`
Reusable button styling for the call-to-action buttons.

### `src/components/ui/card.tsx`
Reusable card styling for product cards, testimonials, and feature blocks.

### `src/components/ui/badge.tsx`
Reusable badge styling for small labels like section tags.

### `src/components/ui/separator.tsx`
A thin divider used between content areas.

### `src/lib/utils.ts`
A small helper that merges Tailwind classes cleanly.

### `public/placeholders/*`
These are temporary placeholder image files used for the hero, products, and gallery. They can be replaced later with real brand photos.

### `README.md`
This file explains how to run the project locally and notes that the images and contact fields are placeholders.

### `.github/copilot-instructions.md`
This is workspace guidance for Copilot and is not part of the actual website.

## Simple Summary

If you want the simplest way to think about the project:

- `src/app/page.tsx` is the main page content
- `src/app/layout.tsx` is the global page wrapper
- `src/components/*` contains reusable building blocks
- `public/placeholders/*` contains temporary images
- `src/app/globals.css` and `tailwind.config.ts` control the look and feel

## Editing Tip

If you only want to change text on the website, start with `src/app/page.tsx`.
If you want to change styling, look at `src/app/globals.css` and `tailwind.config.ts`.

## What To Edit For Common Changes

### All website text
Edit `src/app/page.tsx`.

That file contains the hero headline, subheadline, section headings, product descriptions, testimonials, CTA wording, contact section labels, and footer text.

### Phone number, WhatsApp link, email, location, Instagram, Facebook
Edit `src/app/page.tsx`.

Look for the `contactItems` array near the top of the file. Replace these placeholders:

- `[ADD_PHONE]`
- `[ADD_WHATSAPP]`
- `[ADD_EMAIL]`
- `[ADD_LOCATION]`
- `[ADD_INSTAGRAM]`
- `[ADD_FACEBOOK]`

If you want the WhatsApp button to open a real chat link, update the WhatsApp link inside the header and CTA buttons in `src/app/page.tsx` and `src/components/site-header.tsx`.

### Testimonials
Edit `src/app/page.tsx`.

Look for the `testimonials` array. Change the quote, name, and role values there.

### Product names and descriptions
Edit `src/app/page.tsx`.

Look for the `featuredProducts` array. Change each product title and description there.

### Gallery image titles and categories
Edit `src/app/page.tsx`.

Look for the `galleryItems` array. Change the title and category for each gallery item there.

### Images
Replace the files inside `public/placeholders/`.

The current homepage images use these placeholder SVG files:

- `public/placeholders/hero-wedding.svg`
- `public/placeholders/bouquet.svg`
- `public/placeholders/tiara.svg`
- `public/placeholders/ring-plate.svg`
- `public/placeholders/boutonniere.svg`
- `public/placeholders/flower-basket.svg`
- `public/placeholders/hair-accessory.svg`
- `public/placeholders/gallery-1.svg`
- `public/placeholders/gallery-2.svg`
- `public/placeholders/gallery-3.svg`
- `public/placeholders/gallery-4.svg`
- `public/placeholders/gallery-5.svg`

If you replace a file with a new image using the same filename, the website will automatically use the new image.

### Header wording
Edit `src/components/site-header.tsx`.

This is where the logo subtitle and WhatsApp button text live.

### Section titles and shared section headings
Edit `src/components/section-heading.tsx` if you want to change the reusable heading style.

### Layout and SEO title
Edit `src/app/layout.tsx`.

This is where the browser tab title, description, and shared page metadata are defined.

### Styling and colors
Edit `src/app/globals.css` for the base theme, and `tailwind.config.ts` for the custom design tokens, shadows, and animations.
