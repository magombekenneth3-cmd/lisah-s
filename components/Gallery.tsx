import Image from 'next/image'

interface GalleryItem {
  cls: string
  label: string
  delay: string
  image: string
  alt: string
  objectPosition: string
  sizes: string
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    cls: 'gi-1',
    label: 'Blush Feathered Gown',
    delay: '',
    image: '/images/blush-gown.png',
    alt: "Blush feathered mermaid gown for hire at Lisah's Elegance Hub Kampala Uganda",
    objectPosition: 'top center',
    sizes: '(max-width: 768px) 100vw, (max-width: 1100px) 50vw, 50vw',
  },
  {
    cls: 'gi-2',
    label: 'Black Sequin Gown',
    delay: 'd1',
    image: '/images/black-gown.png',
    alt: "Black sequin mermaid gown for hire at Lisah's Elegance Hub Kampala",
    objectPosition: 'top center',
    sizes: '(max-width: 768px) 100vw, (max-width: 1100px) 50vw, 25vw',
  },
  {
    cls: 'gi-3',
    label: 'Red Mini Dress',
    delay: 'd2',
    image: '/images/red-dress.png',
    alt: "Red beaded sequin mini dress for hire at Lisah's Elegance Hub Kampala",
    objectPosition: 'top center',
    sizes: '(max-width: 768px) 100vw, (max-width: 1100px) 50vw, 25vw',
  },
  {
    cls: 'gi-4',
    label: 'Aqua Toddler Dress',
    delay: 'd3',
    image: '/images/toddler-dress.png',
    alt: "Aqua sequin toddler party dress for hire at Lisah's Elegance Hub Kampala",
    objectPosition: 'center',
    sizes: '(max-width: 768px) 100vw, (max-width: 1100px) 50vw, 25vw',
  },
  {
    cls: 'gi-5',
    label: 'White Princess Ballgown',
    delay: 'd1',
    image: '/images/girls-gown.png',
    alt: "White princess ballgown for girls hire at Lisah's Elegance Hub Kampala Uganda",
    objectPosition: 'top center',
    sizes: '(max-width: 768px) 100vw, (max-width: 1100px) 100vw, 50vw',
  },
  {
    cls: 'gi-6',
    label: 'Blush Evening Gown',
    delay: 'd2',
    image: '/images/blush-gown.png',
    alt: "Blush evening gown detail for hire at Lisah's Elegance Hub Kampala",
    objectPosition: 'center bottom',
    sizes: '(max-width: 768px) 100vw, (max-width: 1100px) 50vw, 25vw',
  },
  {
    cls: 'gi-7',
    label: 'Black Sequin Detail',
    delay: 'd3',
    image: '/images/black-gown.png',
    alt: "Black sequin gown detail for hire at Lisah's Elegance Hub Kampala Uganda",
    objectPosition: 'center bottom',
    sizes: '(max-width: 768px) 100vw, (max-width: 1100px) 50vw, 25vw',
  },
]

export function Gallery() {
  return (
    <section className="sec sec-dark" id="gallery" aria-label="Dress hire gallery Kampala Uganda">
      <div className="reveal" style={{ marginBottom: '3rem' }}>
        <p className="sec-label">The Collection</p>
        <h2 className="sec-title">
          Every Shade of <em>Stunning</em>
        </h2>
        <p className="sec-desc">
          From blush to black, fire-engine red to ivory white — there&apos;s a Lisah&apos;s dress
          for every woman, every girl, every moment.
        </p>
      </div>

      <div className="gallery-grid">
        {GALLERY_ITEMS.map(({ cls, label, delay, image, alt, objectPosition, sizes }) => (
          <div key={cls} className={`gi ${cls} reveal ${delay}`}>
            <div className="gi-img-wrap">
              <Image
                src={image}
                alt={alt}
                fill
                sizes={sizes}
                className="gi-img"
                style={{ objectFit: 'cover', objectPosition }}
              />
            </div>
            <div className="gi-hover">
              <span className="gi-label">{label}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
