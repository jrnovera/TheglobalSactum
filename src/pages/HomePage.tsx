import HeroBanner from '../components/HeroBanner'
import CTASection from '../components/CTASection'
import FeatureSection from '../components/FeatureSection'
import DiscoverGrid from '../components/DiscoverGrid'
import TextBlock from '../components/TextBlock'
import Gallery from '../components/Gallery'
import Philosophy from '../components/Philosophy'
import Newsletter from '../components/Newsletter'
import DiscoverWays from '../components/DiscoverWays'
import ExperiencesSection from '../components/ExperiencesSection'
import PremiumCollection from '../components/PremiumCollection'
import FeaturedVenues from '../components/FeaturedVenues'
import DiscoverySurface from '../components/DiscoverySurface'
import QuoteSection from '../components/QuoteSection'

export default function HomePage() {
  return (
    <>
      <HeroBanner />
      <CTASection />
      <FeatureSection />
      <DiscoverGrid />
      <TextBlock />
      <Gallery />
      <DiscoverWays />
      <ExperiencesSection />
      <PremiumCollection />
      <QuoteSection />
      <FeaturedVenues />
      <DiscoverySurface />
      
      <Philosophy />
      <Newsletter />
    </>
  )
}
