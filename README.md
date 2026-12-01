# Gillis Tree Solutions

React, Next.js and TypeScript website with custom CSS. Repository: https://github.com/BillyGoat2000/gillistree

## Run and validate

Use Node.js 24. Run `npm ci`, then `npm run dev`. Validate with `npm run typecheck` and `npm run build`.

## Current experience

- Image-led homepage using six clearly labeled AI recreations based on Gillis photos, optimized to WebP.
- Sticky navigation, verified telephone/text/email links and persistent mobile contact actions.
- Five service overviews, with tree removal given the greatest prominence.
- Filterable before/after gallery with native modal viewing, previous/next controls and Escape dismissal.
- Commercial inquiries, Belmont/West Michigan coverage, FAQs and all five owner-provided social profiles.
- Two-step estimate email composer. Fields persist when navigating backward. Commercial CTA selects the commercial flow.

The form opens a draft in the visitor's email app. The visitor must attach any photographs and send the message there. The website does not claim to have delivered anything, collect uploads or store leads. A reliable server-side lead-delivery integration still needs to be configured if direct web submission is desired.

## Verified company content

Checked November 30, 2026. The correct existing domain is **gillistrees.com**, not the initially supplied gillistree.com.

| Source                                 | Used for                                                                                                                         |
| -------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| https://www.gillistrees.com/home       | Company name, West Michigan/Kent County, residential/commercial work, fully insured, locally owned, original work photographs    |
| https://www.gillistrees.com/services   | Tree removal, trimming/pruning, stump grinding, storm cleanup, lot clearing, Belmont and surrounding communities, free estimates |
| https://www.gillistrees.com/contact-us | 616-438-3984, GillisTrees@gmail.com and call/text/email contact methods                                                          |

The six `public/images/work-*.webp` files are optimized copies of photographs published on the existing company homepage, in their source order. Gallery captions describe visible work without invented addresses, dates, customer names or results. No reviews, ratings, arborist certifications, years in business or 24/7 availability have been added.

The displayed `public/images/recreated-*.webp` assets were made with the built-in image_gen tool at the owner's request. These are illustrative reconstructions, not documentary job-site photographs. Originals are retained unchanged. All five comparisons are 1440 × 960 with before on the left and after on the right; the hero is 1080 × 1440. Prompts and generation provenance are in `review/image-generation.json`. Labels in the hero, service card, gallery, commercial panel and image viewer disclose the recreated imagery.

## Reference review

- https://www.whymonster.com/ — visible estimate actions and clear service choices.
- https://www.davey.com/ — distinct residential/commercial paths and work examples.
- https://www.bartlett.com/ — prominent local contact information and a clear hierarchy of services and supporting content.

The implementation applies these interaction patterns with Gillis branding and source material; it does not reuse competitor copy or imagery.

## Verification

Production build and TypeScript checks pass. Browser checks covered desktop (1440px), tablet (768px) and mobile (390px) document widths, no horizontal overflow, service dialog open/Escape close, project filtering and next-image navigation, mobile menu closure, FAQ expansion, commercial form selection, form step validation and retained values, internal anchor targets and the five supplied social URLs. No browser console errors were observed in this session. No real email, SMS or phone call was sent during tests.

Clean screenshots are in `review/desktop.jpg`, `review/mobile.jpg` and `review/full-page.jpg`. Lighthouse has not been run; no score or Core Web Vitals result is claimed.

## Deployment and remaining scope

Vercel detects Next.js at the repository root. Build: `npm run build`. Install: `npm ci`. No environment variables are required for the current email composer.

The design refinement is prepared on `codex/site-refinement` for review. Production merge/deployment requires approval. Preview metadata remains `noindex`; configure the final canonical domain, indexability, sitemap, structured data and any legacy redirects as part of launch. Dedicated service/location pages, direct web lead submission, private uploads and analytics are still future implementation items.
