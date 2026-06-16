# Lisah's Elegance Hub

Premium dress hire website for Lisah's Elegance Hub, Kampala, Uganda.

Built with **Next.js 14** (App Router), **TypeScript**, and a custom CSS design system.

---

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Project structure

```
├── app/
│   ├── globals.css          # Full design system (CSS variables, all styles)
│   ├── layout.tsx           # Root layout: fonts, metadata, JSON-LD schema
│   └── page.tsx             # Page assembly
├── components/
│   ├── AnimationProvider.tsx  # IntersectionObserver scroll reveals (client)
│   ├── Booking.tsx            # Contact & booking CTA section
│   ├── CollectionSvgs.tsx     # SVG dress illustrations for collection cards
│   ├── Collections.tsx        # Three-column collection cards
│   ├── Drape.tsx              # Diagonal CSS divider between sections
│   ├── FAQ.tsx                # Accordion FAQ (client, AEO microdata)
│   ├── Features.tsx           # Four feature cards
│   ├── Footer.tsx             # Footer with structured NAP
│   ├── Gallery.tsx            # 7-cell gradient gallery grid
│   ├── Hero.tsx               # Hero section with stats
│   ├── HeroGownSvg.tsx        # Large hero dress illustration
│   ├── Navbar.tsx             # Fixed nav with scroll effect (client)
│   ├── OccasionsTicker.tsx    # Scrolling occasions ribbon (client)
│   └── WhatsAppFloat.tsx      # Fixed floating WhatsApp button
├── lib/
│   └── constants.ts           # All contact info, content arrays, types
└── public/
    └── images/
        └── README.md          # Instructions for adding real photos
```

---

## Customisation

### Update contact details

All contact info lives in one place: **`lib/constants.ts`**

```ts
export const PHONE_DISPLAY = '+256 777 651 645'
export const WHATSAPP_NUMBER = '256777651645'
export const EMAIL = 'nambirolisah@gmail.com'
export const INSTAGRAM_HANDLE = 'lisah.adrine'
```

### Update the domain

Replace `https://lisahselegancehub.com` in **`lib/constants.ts`**:

```ts
export const SITE_URL = 'https://youractualdomain.com'
```

This propagates to all canonical URLs, Open Graph tags, and JSON-LD schema automatically.

### Add real photos

See `public/images/README.md` for full instructions.

### Add/edit FAQ items

Edit the `FAQ_ITEMS` array in `lib/constants.ts`. Changes propagate to both the visible accordion and the JSON-LD `FAQPage` schema.

### Add/edit collections

Edit the `COLLECTIONS` array in `lib/constants.ts`.

---

## SEO, GEO, AEO & AIO

| Layer | Implementation |
|-------|----------------|
| **SEO** | Next.js Metadata API — title, description, robots, canonical, OG, Twitter Card |
| **GEO** | `geo.region`, `geo.placename`, `geo.position`, `ICBM` meta tags; `PostalAddress` + `GeoCoordinates` in schema |
| **AEO** | `FAQPage` JSON-LD + HTML `itemscope`/`itemprop` microdata; question-targeted copy |
| **AIO** | Full `@graph` schema: `LocalBusiness` + `FAQPage` + `WebSite` + `BreadcrumbList`; `alternateName`, `knowsAbout`, `serviceType`, `areaServed` for entity clarity |

---

## Deployment

### Vercel (recommended)

```bash
npx vercel
```

### Self-hosted

```bash
npm run build
npm start
```

---

## Colours

| Token | Hex | Usage |
|-------|-----|-------|
| `--ink` | `#0D0A08` | Page background |
| `--gold` | `#C9A250` | Primary accent |
| `--blush` | `#E8B4A0` | Secondary accent |
| `--champ` | `#F2E5CC` | Primary text |
| `--sky` | `#7DD9E8` | Toddlers accent |
| `--muted` | `#8A7868` | Secondary text |

All tokens are in `app/globals.css` under `:root`.
