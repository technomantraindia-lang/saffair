import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import ScrollProgress from '../components/layout/ScrollProgress'
import ParticleField from '../components/futura/ParticleField'
import AboutHero from '../components/about/AboutHero'
import AboutJourney from '../components/about/AboutJourney'
import AboutResearch from '../components/about/AboutResearch'
import AboutTechIntro from '../components/about/AboutTechIntro'
import AboutWireframe from '../components/about/AboutWireframe'
import AboutProcess from '../components/about/AboutProcess'
import AboutFeatures from '../components/about/AboutFeatures'
import AboutComparison from '../components/about/AboutComparison'
import AboutDesign from '../components/about/AboutDesign'
import AboutDetails from '../components/about/AboutDetails'
import AboutSpaces from '../components/about/AboutSpaces'
import AboutCTA from '../components/about/AboutCTA'
import '../styles/futura.css'
import '../styles/about.css'

export default function AboutUsPage() {
  return (
    <>
      <ScrollProgress />
      <ParticleField />
      <Header />
      <main className="futura-page about-page">
        <AboutHero />
        <AboutJourney />
        <AboutResearch />
        <AboutTechIntro />
        <AboutWireframe />
        <AboutProcess />
        <AboutFeatures />
        <AboutComparison />
        <AboutDesign />
        <AboutDetails />
        <AboutSpaces />
        <AboutCTA />
      </main>
      <Footer />
    </>
  )
}
