'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { SparklesIcon, ShoppingBagIcon, HeartIcon } from '@heroicons/react/24/outline'

interface Product {
  id: number
  name: string
  price: number
  image: string
  category: string
  rating: number
  matchScore: number
}

interface RecommendationSystemProps {
  selectedProduct?: any
}

const mockRecommendations: Product[] = [
  {
    id: 101,
    name: 'Matching Handbag',
    price: 199,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300',
    category: 'Accessories',
    rating: 4.8,
    matchScore: 95
  },
  {
    id: 102,
    name: 'Complementary Shoes',
    price: 149,
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=300',
    category: 'Shoes',
    rating: 4.7,
    matchScore: 92
  },
  {
    id: 103,
    name: 'Elegant Necklace',
    price: 89,
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=300',
    category: 'Jewelry',
    rating: 4.6,
    matchScore: 88
  },
  {
    id: 104,
    name: 'Stylish Belt',
    price: 79,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300',
    category: 'Accessories',
    rating: 4.5,
    matchScore: 85
  }
]

export default function RecommendationSystem({ selectedProduct }: RecommendationSystemProps) {
  const [recommendations, setRecommendations] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [showRecommendations, setShowRecommendations] = useState(false)

  useEffect(() => {
    if (selectedProduct) {
      generateRecommendations()
    }
  }, [selectedProduct])

  const generateRecommendations = async () => {
    setIsLoading(true)
    setShowRecommendations(true)
    
    // Simulate AI recommendation processing
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    setRecommendations(mockRecommendations)
    setIsLoading(false)
  }

  const addToCart = (product: Product) => {
    // This would integrate with a shopping cart system
    console.log('Added to cart:', product)
  }

  const addToWishlist = (product: Product) => {
    // This would integrate with a wishlist system
    console.log('Added to wishlist:', product)
  }

  return (
    <section className="py-20 bg-gradient-to-br from-primary-50 to-secondary-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center space-x-2 mb-4"
          >
            <SparklesIcon className="h-8 w-8 text-primary-500" />
            <h2 className="text-4xl font-display font-bold text-gray-900">
              AI Recommendations
            </h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-600 max-w-3xl mx-auto"
          >
            Our AI analyzes your style preferences, body measurements, and selected items to suggest 
            the perfect accessories and complementary pieces for a complete look
          </motion.p>
        </div>

        {/* Recommendation Trigger */}
        {!showRecommendations && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <div className="bg-white rounded-2xl shadow-lg p-8 max-w-2xl mx-auto">
              <SparklesIcon className="h-16 w-16 text-primary-500 mx-auto mb-4" />
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                Get Personalized Recommendations
              </h3>
              <p className="text-gray-600 mb-6">
                Select any product to see AI-powered recommendations for accessories and complementary items
              </p>
              <button
                onClick={generateRecommendations}
                className="btn-primary text-lg px-8 py-3"
              >
                Generate Recommendations
              </button>
            </div>
          </motion.div>
        )}

        {/* Loading State */}
        {isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <div className="bg-white rounded-2xl shadow-lg p-12 max-w-2xl mx-auto">
              <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary-500 mx-auto mb-6"></div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Analyzing Your Style
              </h3>
              <p className="text-gray-600">
                Our AI is finding the perfect accessories and complementary pieces for you...
              </p>
            </div>
          </motion.div>
        )}

        {/* Recommendations Display */}
        {showRecommendations && !isLoading && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            {/* Selected Product Context */}
            {selectedProduct && (
              <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  Based on your selection:
                </h3>
                <div className="flex items-center space-x-4">
                  <img
                    src={selectedProduct.image}
                    alt={selectedProduct.name}
                    className="w-20 h-20 object-cover rounded-lg"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-900">{selectedProduct.name}</h4>
                    <p className="text-gray-600">${selectedProduct.price}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Recommendations Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {recommendations.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="group card hover:shadow-xl transition-all duration-300"
                >
                  {/* Product Image */}
                  <div className="relative overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    
                    {/* Match Score Badge */}
                    <div className="absolute top-3 right-3">
                      <div className="bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                        {product.matchScore}% Match
                      </div>
                    </div>

                    {/* Quick Actions */}
                    <div className="absolute top-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <button
                        onClick={() => addToWishlist(product)}
                        className="p-2 bg-white rounded-full shadow-md hover:shadow-lg transition-shadow duration-200"
                      >
                        <HeartIcon className="h-4 w-4 text-gray-600" />
                      </button>
                    </div>
                  </div>

                  {/* Product Info */}
                  <div className="p-4">
                    <div className="mb-2">
                      <span className="text-xs text-gray-500 uppercase tracking-wide">
                        {product.category}
                      </span>
                    </div>
                    
                    <h4 className="font-semibold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors duration-200">
                      {product.name}
                    </h4>

                    {/* Rating */}
                    <div className="flex items-center mb-3">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <svg
                            key={i}
                            className={`h-3 w-3 ${
                              i < Math.floor(product.rating)
                                ? 'text-yellow-400'
                                : 'text-gray-300'
                            }`}
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>
                      <span className="text-xs text-gray-600 ml-1">
                        {product.rating}
                      </span>
                    </div>

                    {/* Price and Add to Cart */}
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-bold text-gray-900">
                        ${product.price}
                      </span>
                      <button
                        onClick={() => addToCart(product)}
                        className="p-2 bg-primary-500 text-white rounded-full hover:bg-primary-600 transition-colors duration-200"
                      >
                        <ShoppingBagIcon className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Complete Outfit Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-center mt-8"
            >
              <button className="bg-gradient-to-r from-primary-500 to-primary-600 text-white font-semibold py-4 px-8 rounded-xl hover:from-primary-600 hover:to-primary-700 transition-all duration-200 shadow-lg hover:shadow-xl">
                Add Complete Outfit to Cart
              </button>
            </motion.div>

            {/* AI Insights */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="bg-white rounded-2xl shadow-lg p-6 mt-8"
            >
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <SparklesIcon className="h-8 w-8 text-primary-500" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">
                    AI Style Insights
                  </h4>
                  <p className="text-gray-600 mb-4">
                    Based on your preferences and the selected item, our AI recommends these accessories 
                    that complement your style and create a cohesive, fashionable look.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                    <div className="bg-primary-50 p-3 rounded-lg">
                      <div className="font-medium text-primary-800">Color Harmony</div>
                      <div className="text-primary-600">Perfect color coordination</div>
                    </div>
                    <div className="bg-primary-50 p-3 rounded-lg">
                      <div className="font-medium text-primary-800">Style Match</div>
                      <div className="text-primary-600">Consistent aesthetic</div>
                    </div>
                    <div className="bg-primary-50 p-3 rounded-lg">
                      <div className="font-medium text-primary-800">Occasion Fit</div>
                      <div className="text-primary-600">Perfect for your event</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  )
}
