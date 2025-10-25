'use client'

import { motion } from 'framer-motion'
import { 
  UserIcon,
  RulerIcon,
  InformationCircleIcon
} from '@heroicons/react/24/outline'

export default function SizeGuidePage() {
  const sizeCharts = {
    women: {
      title: "Women's Size Chart",
      measurements: [
        { size: 'XS', bust: '32-33', waist: '24-25', hips: '34-35', us: '0-2', uk: '4-6', eu: '32-34' },
        { size: 'S', bust: '34-35', waist: '26-27', hips: '36-37', us: '4-6', uk: '8-10', eu: '36-38' },
        { size: 'M', bust: '36-37', waist: '28-29', hips: '38-39', us: '8-10', uk: '12-14', eu: '40-42' },
        { size: 'L', bust: '38-39', waist: '30-31', hips: '40-41', us: '12-14', uk: '16-18', eu: '44-46' },
        { size: 'XL', bust: '40-41', waist: '32-33', hips: '42-43', us: '16-18', uk: '20-22', eu: '48-50' },
        { size: 'XXL', bust: '42-43', waist: '34-35', hips: '44-45', us: '20-22', uk: '24-26', eu: '52-54' }
      ]
    },
    men: {
      title: "Men's Size Chart",
      measurements: [
        { size: 'XS', chest: '34-36', waist: '28-30', us: '28-30', uk: '28-30', eu: '44-46' },
        { size: 'S', chest: '36-38', waist: '30-32', us: '32-34', uk: '32-34', eu: '48-50' },
        { size: 'M', chest: '38-40', waist: '32-34', us: '36-38', uk: '36-38', eu: '52-54' },
        { size: 'L', chest: '40-42', waist: '34-36', us: '40-42', uk: '40-42', eu: '56-58' },
        { size: 'XL', chest: '42-44', waist: '36-38', us: '44-46', uk: '44-46', eu: '60-62' },
        { size: 'XXL', chest: '44-46', waist: '38-40', us: '48-50', uk: '48-50', eu: '64-66' }
      ]
    }
  }

  const measuringTips = [
    {
      title: "Bust/Chest",
      description: "Measure around the fullest part of your chest, keeping the tape measure parallel to the ground.",
      icon: "👗"
    },
    {
      title: "Waist",
      description: "Measure around your natural waistline, which is typically the narrowest part of your torso.",
      icon: "📏"
    },
    {
      title: "Hips",
      description: "Measure around the fullest part of your hips, usually about 7-9 inches below your waist.",
      icon: "👖"
    },
    {
      title: "Inseam",
      description: "Measure from the crotch to the bottom of your ankle for pants length.",
      icon: "👟"
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 via-white to-secondary-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <RulerIcon className="h-16 w-16 text-primary-500 mx-auto mb-6" />
            <h1 className="text-5xl font-display font-bold text-gray-900 mb-6">
              Size Guide
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Find your perfect fit with our comprehensive size guide. Use our virtual try-on technology 
              for the most accurate sizing experience.
            </p>
          </motion.div>
        </div>
      </section>

      {/* How to Measure */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-display font-bold text-gray-900 mb-4">
              How to Measure
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Follow these simple steps to get accurate measurements for the perfect fit
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {measuringTips.map((tip, index) => (
              <motion.div
                key={tip.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow duration-300 text-center"
              >
                <div className="text-4xl mb-4">{tip.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {tip.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {tip.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Size Charts */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {/* Women's Size Chart */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-display font-bold text-gray-900 mb-8 text-center">
                {sizeCharts.women.title}
              </h2>
              <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Size</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Bust (in)</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Waist (in)</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Hips (in)</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">US</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">UK</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">EU</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {sizeCharts.women.measurements.map((row, index) => (
                        <tr key={row.size} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                          <td className="px-6 py-4 text-sm font-medium text-gray-900">{row.size}</td>
                          <td className="px-6 py-4 text-sm text-gray-600">{row.bust}</td>
                          <td className="px-6 py-4 text-sm text-gray-600">{row.waist}</td>
                          <td className="px-6 py-4 text-sm text-gray-600">{row.hips}</td>
                          <td className="px-6 py-4 text-sm text-gray-600">{row.us}</td>
                          <td className="px-6 py-4 text-sm text-gray-600">{row.uk}</td>
                          <td className="px-6 py-4 text-sm text-gray-600">{row.eu}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>

            {/* Men's Size Chart */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-display font-bold text-gray-900 mb-8 text-center">
                {sizeCharts.men.title}
              </h2>
              <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Size</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Chest (in)</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Waist (in)</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">US</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">UK</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">EU</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {sizeCharts.men.measurements.map((row, index) => (
                        <tr key={row.size} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                          <td className="px-6 py-4 text-sm font-medium text-gray-900">{row.size}</td>
                          <td className="px-6 py-4 text-sm text-gray-600">{row.chest}</td>
                          <td className="px-6 py-4 text-sm text-gray-600">{row.waist}</td>
                          <td className="px-6 py-4 text-sm text-gray-600">{row.us}</td>
                          <td className="px-6 py-4 text-sm text-gray-600">{row.uk}</td>
                          <td className="px-6 py-4 text-sm text-gray-600">{row.eu}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Virtual Try-On CTA */}
      <section className="py-20 bg-primary-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <UserIcon className="h-16 w-16 text-white mx-auto mb-6" />
            <h2 className="text-4xl font-display font-bold text-white mb-6">
              Get Perfect Fit with Virtual Try-On
            </h2>
            <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
              Skip the guesswork! Our AI-powered virtual try-on technology uses your exact measurements 
              to show you how clothes will fit before you buy.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/"
                className="bg-white text-primary-600 font-semibold py-3 px-8 rounded-lg hover:bg-gray-100 transition-colors duration-200"
              >
                Start Virtual Try-On
              </a>
              <a
                href="/products"
                className="border-2 border-white text-white font-semibold py-3 px-8 rounded-lg hover:bg-white hover:text-primary-600 transition-colors duration-200"
              >
                Browse Products
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Tips Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-display font-bold text-gray-900 mb-4">
              Pro Tips for Perfect Fit
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Expert advice to help you find the perfect size every time
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Measure Over Light Clothing",
                description: "Wear lightweight, form-fitting clothes when taking measurements for the most accurate results.",
                icon: "👕"
              },
              {
                title: "Use a Flexible Tape Measure",
                description: "A soft, flexible measuring tape will give you the most accurate measurements.",
                icon: "📏"
              },
              {
                title: "Measure Twice",
                description: "Always take measurements twice to ensure accuracy. If they differ, take a third measurement.",
                icon: "✅"
              },
              {
                title: "Stand Naturally",
                description: "Stand in a natural, relaxed posture when measuring. Don't suck in your stomach or puff out your chest.",
                icon: "🧍"
              },
              {
                title: "Consider Your Body Shape",
                description: "Different body shapes may need different sizing approaches. Our AI considers your unique proportions.",
                icon: "👤"
              },
              {
                title: "Check Size Charts by Brand",
                description: "Size charts can vary between brands. Always check the specific brand's size chart when available.",
                icon: "🏷️"
              }
            ].map((tip, index) => (
              <motion.div
                key={tip.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow duration-300"
              >
                <div className="text-3xl mb-4">{tip.icon}</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  {tip.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {tip.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Help Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl p-8 text-center"
          >
            <InformationCircleIcon className="h-16 w-16 text-primary-500 mx-auto mb-6" />
            <h2 className="text-3xl font-display font-bold text-gray-900 mb-4">
              Still Need Help?
            </h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Our customer service team is here to help you find the perfect fit. 
              Contact us for personalized sizing assistance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="bg-primary-500 text-white font-semibold py-3 px-8 rounded-lg hover:bg-primary-600 transition-colors duration-200"
              >
                Contact Support
              </a>
              <a
                href="/contact"
                className="border-2 border-primary-500 text-primary-600 font-semibold py-3 px-8 rounded-lg hover:bg-primary-50 transition-colors duration-200"
              >
                Live Chat
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
