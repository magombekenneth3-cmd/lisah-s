export const SITE_URL = 'https://lisahselegancehub.com'
export const PHONE_DISPLAY = '+256 777 651 645'
export const PHONE_RAW = '+256777651645'
export const WHATSAPP_NUMBER = '256777651645'
export const EMAIL = 'nambirolisah@gmail.com'
export const INSTAGRAM_HANDLE = 'lisah.adrine'
export const INSTAGRAM_URL = 'https://instagram.com/lisah.adrine'

export function whatsappUrl(message = '') {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}

export const DEFAULT_BOOKING_MSG = "Hi Lisah, I'd like to book a dress from your collection."

export interface Collection {
  id: string
  category: string
  name: string
  description: string
  cardClass: string
  whatsappMsg: string
  image: string
  imageAlt: string
  objectPosition: string
}

export const COLLECTIONS: Collection[] = [
  {
    id: 'women',
    category: "Women's Collection",
    name: 'Evening Gowns',
    description:
      'Mermaid silhouettes, feathered shoulders, beaded corsets. Designed to make you feel extraordinary for weddings and celebrations.',
    cardClass: 'coll-women',
    whatsappMsg: "Hi Lisah, I'm interested in women's evening gowns.",
    image: '/images/blush-gown.png',
    imageAlt: 'Blush feathered mermaid gown available for hire at Lisah\'s Elegance Hub Kampala Uganda',
    objectPosition: 'top center',
  },
  {
    id: 'girls',
    category: "Girls' Collection",
    name: 'Princess Gowns',
    description:
      'Flowing ballgowns and tulle confections for girls aged 4–15. Perfect for weddings, parties and special events.',
    cardClass: 'coll-girls',
    whatsappMsg: "Hi Lisah, I'm interested in girls' dresses.",
    image: '/images/girls-gown.png',
    imageAlt: 'White princess ballgown for girls available for hire at Lisah\'s Elegance Hub Kampala',
    objectPosition: 'top center',
  },
  {
    id: 'toddlers',
    category: "Toddlers' Collection",
    name: 'Little Royals',
    description:
      'Adorable sequined party dresses for your tiniest princess. Ages 1–4, available in every colour imaginable.',
    cardClass: 'coll-tots',
    whatsappMsg: "Hi Lisah, I'm interested in toddler party dresses.",
    image: '/images/toddler-dress.png',
    imageAlt: 'Aqua sequin party dress for toddlers available for hire at Lisah\'s Elegance Hub Kampala',
    objectPosition: 'center',
  },
]

export interface FaqItem {
  question: string
  answer: string
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Where can I rent a dress in Kampala, Uganda?',
    answer:
      "Lisah's Elegance Hub is Kampala's premier premium dress rental service, located in Uganda's Central Region. We offer hundreds of luxury gowns for women and children. Contact us on WhatsApp at +256 777 651 645 to browse the full collection and book your look.",
  },
  {
    question: "How do I book a dress hire from Lisah's Elegance Hub?",
    answer:
      'Booking is quick and simple. Send a WhatsApp message to +256 777 651 645, describe your event and preferred style, and we\'ll confirm availability and reserve your dress. You can also call the same number, email nambirolisah@gmail.com, or DM us on Instagram @lisah.adrine.',
  },
  {
    question: 'Do you hire dresses for children and toddlers?',
    answer:
      'Absolutely. Our children\'s collection includes princess ballgowns and formal dresses for girls aged 4–15, and adorable sequined party dresses for toddlers aged 1–4. All are available in multiple sizes and a wide range of colours — from ivory white to aqua blue to blush pink.',
  },
  {
    question: 'What occasions are the dresses available for?',
    answer:
      "Our dresses are perfect for weddings, birthday parties, traditional introduction ceremonies (kwanjula), photoshoots, graduations, bridal parties, church services, anniversary dinners, baby showers, school balls and every special occasion in Kampala or across Uganda.",
  },
  {
    question: 'How long is the dress hire period?',
    answer:
      'We offer flexible rental periods including day hire, weekend hire and extended packages for multi-day bookings. Contact us on WhatsApp at +256 777 651 645 to discuss your event dates and find the best arrangement.',
  },
  {
    question: 'What dress styles and colours are available?',
    answer:
      'Our collection includes mermaid gowns, feathered evening gowns, beaded corset dresses, sequin mini dresses, off-shoulder gowns, ballgowns, tulle princess dresses and ruffled toddler party dresses. Available colours include blush pink, black, red, ivory white, antique gold, aqua blue, mauve and many more.',
  },
]

export const OCCASION_ITEMS = [
  'Weddings',
  'Birthday Parties',
  'Photoshoots',
  'Special Occasions',
  'Church Events',
  'Graduations',
  'Bridal Parties',
  'Anniversary Dinners',
  'Baby Showers',
  'Kampala Events',
  'Kwanjula Ceremonies',
  'School Balls',
]

export interface Feature {
  name: string
  description: string
  icon: 'star' | 'crown' | 'sparkle' | 'calendar'
}

export const FEATURES: Feature[] = [
  {
    name: 'Exquisite Collections',
    description:
      'Hundreds of designer-quality gowns for women and children across every style, silhouette, and occasion.',
    icon: 'star',
  },
  {
    name: 'Premium Quality',
    description:
      'Every dress is professionally cleaned and inspected before each hire. You always receive it in perfect, runway condition.',
    icon: 'crown',
  },
  {
    name: 'Timeless Elegance',
    description:
      'Our curated collection balances classic silhouettes with modern luxury — styles that photograph beautifully and feel extraordinary.',
    icon: 'sparkle',
  },
  {
    name: 'Flexible Packages',
    description:
      'Day, weekend and extended hire packages available. Book via WhatsApp in minutes — simple, fast, and completely stress-free.',
    icon: 'calendar',
  },
]
