# Gelder Roofing Ltd — website

Single-page marketing site for Gelder Roofing Ltd (Bradford, West Yorkshire).
Built with Next.js 16 (App Router), TypeScript, Tailwind CSS v4 and Lucide icons.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

Set `NEXT_PUBLIC_SITE_URL` (e.g. `https://www.example.co.uk`) in production so canonical
URLs, Open Graph tags, `robots.txt` and `sitemap.xml` use the real domain.

## What is verified, and what is not

The company's Facebook page requires a login and could not be read when this site was
built, so only these facts are used as fact. All come from the Companies House register:

- Name: Gelder Roofing Ltd. Company no. 04456972. Incorporated June 2002.
- Based in Bradford, West Yorkshire.
- Facebook page URL.

No testimonials, accreditations, guarantees, insurance, years trading or statistics are
claimed anywhere.

## Before going live: checklist for the business

| Item | Where | Status |
| --- | --- | --- |
| Phone number and email | `src/lib/site.ts` (`phone`, `email`) | Not verified, so hidden. Fill these in and they appear in the contact section, footer and structured data. |
| Services list | `src/lib/content.ts` (`services`) | Placeholder list of common roofing work. Confirm, then remove the "Preview note" in `src/components/Services.tsx`. |
| Project photos | `src/assets/photos/`, `src/lib/photos.ts`, `galleryItems` in `src/lib/content.ts` | Stock images from Unsplash, labelled on the site as illustrative. Replace them with real project photos, then remove the gallery notice and the "Illustrative photography" captions. |
| Contact form | `src/components/ContactForm.tsx` (`onSubmit`) | Demo only. Validates input but sends nothing, and tells the visitor so. Connect it to a Server Action or form service. |
| Privacy notice | Not built | Add one once the form collects real enquiries (UK GDPR). |
| Map | Not built | Add it only if the business confirms a customer-facing address. |

## Structure

- `src/app/` holds the layout and metadata, the page, `icon.svg`, the OG image, robots and sitemap.
- `src/components/` holds one component per section: Header, Hero, Approach, Services, About, Gallery, WhyChoose, CtaBand, Contact and ContactForm, Footer, MobileActionBar.
- `src/lib/` holds the business data (`site.ts`), copy (`content.ts`) and the photo registry with credits (`photos.ts`).
