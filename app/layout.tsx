import type { Metadata } from 'next'
import { Cormorant_Garamond, DM_Sans, Great_Vibes } from 'next/font/google'
import './globals.css'
import { AnimationProvider } from '@/components/AnimationProvider'
import { SITE_URL, PHONE_DISPLAY, WHATSAPP_NUMBER, EMAIL, INSTAGRAM_URL } from '@/lib/constants'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-dm-sans',
  display: 'swap',
})

const greatVibes = Great_Vibes({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-great-vibes',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Dress Hire in Kampala Uganda | Lisah's Elegance Hub – Women & Children Gowns",
    template: "%s | Lisah's Elegance Hub",
  },
  description:
    'Premium dress hire in Kampala, Uganda. Designer gowns for women, princess ballgowns for girls and party dresses for toddlers. Perfect for weddings, birthdays & photoshoots. Book via WhatsApp: +256 777 651 645.',
  keywords: [
    'dress hire Kampala',
    'dress rental Uganda',
    'gown hire Kampala Uganda',
    'wedding dress rental Uganda',
    'birthday dress Kampala',
    'children dress hire Uganda',
    'evening gown rental Kampala',
    'photoshoot dress Uganda',
    'mermaid gown hire Kampala',
    'kids dress rental Uganda',
    'flower girl dress Uganda',
    'kwanjula dress Uganda',
  ],
  authors: [{ name: "Lisah's Elegance Hub" }],
  creator: "Lisah's Elegance Hub",
  publisher: "Lisah's Elegance Hub",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: "Lisah's Elegance Hub",
    title: "Lisah's Elegance Hub – Premium Dress Hire in Kampala, Uganda",
    description:
      'Designer gowns for women and children available for hire in Kampala. Weddings, birthdays, photoshoots and special events. Book now on WhatsApp: +256 777 651 645.',
    locale: 'en_UG',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Lisah's Elegance Hub – Dress Hire Kampala, Uganda",
    description:
      'Premium gown rental for women and children in Kampala. Weddings, birthdays, photoshoots. Book on WhatsApp: +256 777 651 645.',
  },
  other: {
    'geo.region': 'UG-C',
    'geo.placename': 'Kampala, Uganda',
    'geo.position': '0.3476;32.5825',
    ICBM: '0.3476, 32.5825',
    'theme-color': '#0D0A08',
    'apple-mobile-web-app-title': "Lisah's Elegance Hub",
    'format-detection': 'telephone=yes',
  },
}

const schemaOrg = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['LocalBusiness', 'ClothingStore'],
      '@id': `${SITE_URL}/#business`,
      name: "Lisah's Elegance Hub",
      alternateName: ["Lisahs Elegance Hub", "Lisah Elegance Hub Kampala"],
      description:
        "Lisah's Elegance Hub is Kampala's premier premium dress rental service, offering luxury gowns for women and children. We specialise in mermaid gowns, evening wear, beaded corset dresses, princess ballgowns for girls and party dresses for toddlers. Available for weddings, birthdays, photoshoots, graduations and all special occasions across Uganda.",
      url: `${SITE_URL}/`,
      telephone: `+${WHATSAPP_NUMBER}`,
      email: EMAIL,
      foundingDate: '2022',
      slogan: 'Dress to Impress. Memories to Treasure.',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Kampala',
        addressRegion: 'Central Region',
        addressCountry: 'UG',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 0.3476,
        longitude: 32.5825,
      },
      areaServed: [
        { '@type': 'City', name: 'Kampala' },
        { '@type': 'Country', name: 'Uganda' },
      ],
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
          opens: '09:00',
          closes: '20:00',
        },
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: 'Sunday',
          opens: '10:00',
          closes: '18:00',
        },
      ],
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: `+${WHATSAPP_NUMBER}`,
        contactType: 'customer service',
        availableLanguage: ['English', 'Luganda'],
      },
      sameAs: [INSTAGRAM_URL],
      priceRange: 'UGX',
      currenciesAccepted: 'UGX',
      paymentAccepted: 'Cash, Mobile Money, MTN MoMo, Airtel Money',
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Dress Hire Collections',
        itemListElement: [
          {
            '@type': 'OfferCatalog',
            name: "Women's Evening Gowns",
            description:
              "Premium mermaid gowns, feathered dresses, beaded corset evening wear and sequin gowns available for hire in Kampala, Uganda.",
          },
          {
            '@type': 'OfferCatalog',
            name: "Girls' Princess Dresses",
            description:
              "Ballgowns, tulle dresses and formal princess gowns for girls aged 4 to 15 years.",
          },
          {
            '@type': 'OfferCatalog',
            name: 'Toddler Party Dresses',
            description:
              "Adorable sequined party dresses and miniature gowns for toddlers aged 1 to 4 years.",
          },
        ],
      },
      knowsAbout: ['Dress Hire', 'Gown Rental', 'Wedding Fashion', 'Event Styling', "Children's Formalwear"],
      serviceType: 'Dress Rental and Gown Hire',
    },
    {
      '@type': 'FAQPage',
      '@id': `${SITE_URL}/#faq`,
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Where can I rent a dress in Kampala, Uganda?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: "Lisah's Elegance Hub in Kampala, Uganda is a premium dress rental service offering hundreds of luxury gowns for women and children. Contact us on WhatsApp at " + PHONE_DISPLAY + ".",
          },
        },
        {
          '@type': 'Question',
          name: "How do I book a dress hire from Lisah's Elegance Hub?",
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Send a WhatsApp message to ' + PHONE_DISPLAY + ', describe your event and preferred style, and we will confirm availability and reserve your dress.',
          },
        },
        {
          '@type': 'Question',
          name: 'Do you hire dresses for children in Uganda?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: "Yes. We offer princess ballgowns for girls aged 4–15 and party dresses for toddlers aged 1–4.",
          },
        },
        {
          '@type': 'Question',
          name: 'What occasions are the dresses available for?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: "Weddings, birthday parties, kwanjula ceremonies, photoshoots, graduations, bridal parties, church services, anniversary dinners, baby showers and all special occasions across Uganda.",
          },
        },
        {
          '@type': 'Question',
          name: 'How long is the dress hire period?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Flexible packages available: day hire, weekend hire and extended hire for multi-day events. Contact us on WhatsApp at ' + PHONE_DISPLAY + ' to arrange.',
          },
        },
        {
          '@type': 'Question',
          name: 'What dress styles and colours are available?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Mermaid gowns, feathered evening gowns, beaded corset dresses, sequin mini dresses, ballgowns, princess dresses and toddler party dresses. Colours include blush, black, red, white, gold, aqua, mauve and many more.',
          },
        },
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: "Lisah's Elegance Hub",
      description: 'Premium dress hire in Kampala, Uganda — luxury gowns for women and children',
      inLanguage: 'en-UG',
      publisher: { '@id': `${SITE_URL}/#business` },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Collections', item: `${SITE_URL}/#collections` },
        { '@type': 'ListItem', position: 3, name: 'Gallery', item: `${SITE_URL}/#gallery` },
        { '@type': 'ListItem', position: 4, name: 'FAQ', item: `${SITE_URL}/#faq` },
        { '@type': 'ListItem', position: 5, name: 'Contact', item: `${SITE_URL}/#contact` },
      ],
    },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en-UG"
      itemScope
      itemType="https://schema.org/WebPage"
      className={`${cormorant.variable} ${dmSans.variable} ${greatVibes.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaOrg) }}
        />
      </head>
      <body>
        <AnimationProvider>{children}</AnimationProvider>
      </body>
    </html>
  )
}
