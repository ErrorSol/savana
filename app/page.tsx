'use client'

import { useState } from 'react'
import Header from '../components/Header'
import Hero from '../components/Hero'
import VirtualTryOn from '../components/VirtualTryOn'
import ProductGrid from '../components/ProductGrid'
import RecommendationSystem from '../components/RecommendationSystem'
import Footer from '../components/Footer'

interface Product {
  id: number
  name: string
  price: number
  originalPrice?: number
  image: string
  category: string
  rating: number
  reviews: number
  isNew?: boolean
  isOnSale?: boolean
}

export default function Home() {
  const [showVirtualTryOn, setShowVirtualTryOn] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)

  return (
    <main className="min-h-screen">
      <Header onTryOnClick={() => setShowVirtualTryOn(true)} />
      
      <Hero onTryOnClick={() => setShowVirtualTryOn(true)} />
      
      <ProductGrid 
        onProductSelect={setSelectedProduct}
        onTryOnClick={() => setShowVirtualTryOn(true)}
      />
      
      <RecommendationSystem selectedProduct={selectedProduct} />
      
      <Footer />
      
      {showVirtualTryOn && (
        <VirtualTryOn 
          onClose={() => setShowVirtualTryOn(false)}
          selectedProduct={selectedProduct}
        />
      )}
    </main>
  )
}
