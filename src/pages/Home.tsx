import Hero from '../components/home/Hero'
import TrustRow from '../components/home/TrustRow'
import RoomCarousel from '../components/home/RoomCarousel'
import PricingCard from '../components/home/PricingCard'
import AmenitiesGrid from '../components/home/AmenitiesGrid'
import CafeTeaser from '../components/home/CafeTeaser'
import Gallery from '../components/home/Gallery'
import LocationSection from '../components/home/LocationSection'
import FinalCta from '../components/home/FinalCta'

/**
 * Home page — SECTION ORDER IS FINAL (A5). Executor: build the section
 * components; do not reorder or add sections here.
 */
export default function Home() {
  return (
    <>
      <Hero />
      <TrustRow />
      <RoomCarousel />
      <PricingCard />
      <AmenitiesGrid />
      <CafeTeaser />
      <Gallery />
      <LocationSection />
      <FinalCta />
    </>
  )
}
