import { Navbar } from '@/components/Navbar'
import { Hero } from '@/components/Hero'
import { Collections } from '@/components/Collections'
import { OccasionsTicker } from '@/components/OccasionsTicker'
import { Gallery } from '@/components/Gallery'
import { Features } from '@/components/Features'
import { FAQ } from '@/components/FAQ'
import { Booking } from '@/components/Booking'
import { Footer } from '@/components/Footer'
import { WhatsAppFloat } from '@/components/WhatsAppFloat'
import { Drape } from '@/components/Drape'

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />

        <Drape variant="light" />
        <Collections />

        <OccasionsTicker />

        <Gallery />

        <Drape variant="dark" />
        <Features />

        <Drape variant="light" flipped />
        <FAQ />

        <Drape variant="dark" />
        <Booking />
      </main>

      <Footer />
      <WhatsAppFloat />
    </>
  )
}
