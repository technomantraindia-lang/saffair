import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import ScrollProgress from '../components/layout/ScrollProgress'
import ParticleField from '../components/futura/ParticleField'
import ContactHero from '../components/contact/ContactHero'
import ContactCards from '../components/contact/ContactCards'
import ContactHub from '../components/contact/ContactHub'
import ContactLocation from '../components/contact/ContactLocation'
import '../styles/futura.css'
import '../styles/contact.css'

export default function ContactUsPage() {
  return (
    <>
      <ScrollProgress />
      <ParticleField />
      <Header />
      <main className="futura-page contact-page">
        <ContactHero />
        <ContactCards />
        <ContactHub />
        <ContactLocation />
      </main>
      <Footer />
    </>
  )
}
