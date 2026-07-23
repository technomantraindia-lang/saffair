import { useCallback, useState } from 'react'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import ScrollProgress from '../components/layout/ScrollProgress'
import ParticleField from '../components/futura/ParticleField'
import ProductsHero from '../components/products/ProductsHero'
import ProductEcosystem from '../components/products/ProductEcosystem'
import ProductsGrid from '../components/products/ProductsGrid'
import ProductFilterBar from '../components/products/ProductFilterBar'
import ProductsMidCTA from '../components/products/ProductsMidCTA'
import FeaturedProductDetail from '../components/products/FeaturedProductDetail'
import ProductInfoPanels from '../components/products/ProductInfoPanels'
import ProductLifeCycle from '../components/products/ProductLifeCycle'
import ProductsFinalCTA from '../components/products/ProductsFinalCTA'
import { DEFAULT_FEATURED_ID } from '../data/productPageContent'
import '../styles/futura.css'
import '../styles/products.css'

export default function ProductsPage() {
  const [featuredId, setFeaturedId] = useState(DEFAULT_FEATURED_ID)

  const handleViewDetails = useCallback((productId) => {
    setFeaturedId(productId)
    requestAnimationFrame(() => {
      document.getElementById('product-detail')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      })
    })
  }, [])

  return (
    <>
      <ScrollProgress />
      <ParticleField />
      <Header />
      <main className="futura-page products-page">
        <ProductsHero />
        <ProductEcosystem />
        <ProductsGrid onViewDetails={handleViewDetails} />
        <ProductFilterBar />
        <ProductsMidCTA />
        <FeaturedProductDetail productId={featuredId} />
        <ProductInfoPanels />
        <ProductLifeCycle />
        <ProductsFinalCTA />
      </main>
      <Footer />
    </>
  )
}
