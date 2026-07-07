import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import ScrollProgress from '../components/layout/ScrollProgress'
import ParticleField from '../components/futura/ParticleField'
import SideRail from '../components/futura/SideRail'
import FuturaHero from '../components/futura/FuturaHero'
import FeaturesBar from '../components/futura/FeaturesBar'
import CategoryExplorer from '../components/futura/CategoryExplorer'
import FiltrationTech from '../components/futura/FiltrationTech'
import CleanAirExperience from '../components/futura/CleanAirExperience'
import FeaturedCarousel from '../components/futura/FeaturedCarousel'
import ProductCompare from '../components/futura/ProductCompare'
import ColorSelector from '../components/futura/ColorSelector'
import AirEcosystem from '../components/futura/AirEcosystem'
import SmartSensors from '../components/futura/SmartSensors'
import FilterTimeline from '../components/futura/FilterTimeline'
import TechSpecsRow from '../components/futura/TechSpecsRow'
import CertificationsBar from '../components/futura/CertificationsBar'
import FuturaTestimonial from '../components/futura/FuturaTestimonial'
import SocialStoriesSlider from '../components/futura/SocialStoriesSlider'
import FuturaCTA from '../components/futura/FuturaCTA'
import '../styles/futura.css'

export default function HomePage() {
  return (
    <>
      <ScrollProgress />
      <ParticleField />
      <SideRail />
      <Header />
      <main className="futura-page">
        <FuturaHero />
        <FeaturesBar />
        <CategoryExplorer />
        <FiltrationTech />
        <CleanAirExperience />
        <FeaturedCarousel />
        <ProductCompare />
        <ColorSelector />
        <AirEcosystem />
        <SmartSensors />
        <FilterTimeline />
        <TechSpecsRow />
        <CertificationsBar />
        <SocialStoriesSlider />
        <FuturaTestimonial />
        <FuturaCTA />
      </main>
      <Footer />
    </>
  )
}
