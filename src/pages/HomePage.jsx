import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import ScrollProgress from '../components/layout/ScrollProgress'
import ParticleField from '../components/futura/ParticleField'
import SideRail from '../components/futura/SideRail'
import FuturaHero from '../components/futura/FuturaHero'
import FeaturesBar from '../components/futura/FeaturesBar'
import CategoryExplorer from '../components/futura/CategoryExplorer'
import FiltrationTech from '../components/futura/FiltrationTech'
import FeaturedCarousel from '../components/futura/FeaturedCarousel'
import ProductCompare from '../components/futura/ProductCompare'
import ColorSelector from '../components/futura/ColorSelector'
import AirEcosystem from '../components/futura/AirEcosystem'
import TechSpecsRow from '../components/futura/TechSpecsRow'
import CertificationsBar from '../components/futura/CertificationsBar'
import FuturaTestimonial from '../components/futura/FuturaTestimonial'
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
        <FeaturedCarousel />
        <ProductCompare />
        <ColorSelector />
        <AirEcosystem />
        <TechSpecsRow />
        <CertificationsBar />
        <FuturaTestimonial />
        <FuturaCTA />
      </main>
      <Footer />
    </>
  )
}
