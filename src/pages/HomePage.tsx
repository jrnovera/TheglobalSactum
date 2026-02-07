import HeroBanner from '../components/HeroBanner'
import CTASection from '../components/CTASection'
import FeatureSection from '../components/FeatureSection'
import DiscoverGrid from '../components/DiscoverGrid'
import TextBlock from '../components/TextBlock'
import Gallery from '../components/Gallery'
import Philosophy from '../components/Philosophy'
import Newsletter from '../components/Newsletter'

export default function HomePage() {
  return (
    <>
      <HeroBanner />
      <CTASection />
      <FeatureSection />
      <DiscoverGrid />
      <TextBlock />
      <Gallery />
      <Philosophy />
      <Newsletter />
    </>
  )
}
