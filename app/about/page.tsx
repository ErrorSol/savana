'use client'

import { motion } from 'framer-motion'
import { SparklesIcon, UsersIcon, LightBulbIcon, HeartIcon } from '@heroicons/react/24/outline'

export default function AboutPage() {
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
            <h1 className="text-5xl font-display font-bold text-gray-900 mb-6">
              About Fashion Savana
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              We're revolutionizing the fashion industry with AI-powered virtual try-on technology, 
              making fashion accessible, personalized, and sustainable for everyone.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-display font-bold text-gray-900 mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Fashion Savana was born from a simple yet powerful idea: what if shopping for clothes 
                  could be as easy as trying them on in your own home, without the hassle of returns 
                  and exchanges?
                </p>
                <p>
                  Founded in 2023 by a team of fashion enthusiasts and AI experts, we set out to 
                  bridge the gap between online shopping and the tactile experience of trying on clothes. 
                  Our mission is to make fashion more accessible, sustainable, and personalized.
                </p>
                <p>
                  Today, we're proud to serve thousands of customers worldwide, helping them discover 
                  their perfect style through cutting-edge virtual try-on technology and AI-powered 
                  recommendations.
                </p>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-primary-100 to-secondary-100 rounded-3xl p-8">
                <div className="aspect-square bg-white rounded-2xl flex items-center justify-center">
                  <SparklesIcon className="h-32 w-32 text-primary-500" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-display font-bold text-gray-900 mb-4">
              Our Values
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do at Fashion Savana
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: SparklesIcon,
                title: "Innovation",
                description: "We constantly push the boundaries of fashion technology to create better experiences for our customers."
              },
              {
                icon: UsersIcon,
                title: "Inclusivity",
                description: "Fashion is for everyone. We celebrate diversity and make fashion accessible to all body types and styles."
              },
              {
                icon: LightBulbIcon,
                title: "Sustainability",
                description: "We're committed to reducing fashion waste through virtual try-on technology and smart recommendations."
              },
              {
                icon: HeartIcon,
                title: "Customer First",
                description: "Our customers are at the heart of everything we do. We listen, learn, and continuously improve."
              }
            ].map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow duration-300"
              >
                <value.icon className="h-12 w-12 text-primary-500 mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-2 lg:order-1"
            >
              <div className="bg-gradient-to-br from-primary-100 to-secondary-100 rounded-3xl p-8">
                <div className="aspect-square bg-white rounded-2xl flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-24 h-24 bg-primary-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                      <span className="text-white text-2xl font-bold">AI</span>
                    </div>
                    <div className="w-16 h-16 bg-secondary-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                      <span className="text-white text-lg font-bold">3D</span>
                    </div>
                    <div className="w-20 h-20 bg-primary-300 rounded-full mx-auto flex items-center justify-center">
                      <span className="text-white text-xl font-bold">AR</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-1 lg:order-2"
            >
              <h2 className="text-4xl font-display font-bold text-gray-900 mb-6">
                Cutting-Edge Technology
              </h2>
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    AI-Powered Virtual Try-On
                  </h3>
                  <p className="text-gray-600">
                    Our advanced machine learning algorithms create accurate 3D avatars from your measurements 
                    and photos, providing realistic outfit visualization.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    Smart Recommendations
                  </h3>
                  <p className="text-gray-600">
                    Our AI analyzes your style preferences, body type, and occasion to suggest the perfect 
                    accessories and complete outfits.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    Sustainable Shopping
                  </h3>
                  <p className="text-gray-600">
                    By reducing returns and helping customers make better choices, we're contributing to 
                    a more sustainable fashion industry.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-display font-bold text-gray-900 mb-4">
              Meet Our Team
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The passionate individuals behind Fashion Savana's success
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah Chen",
                role: "CEO & Co-Founder",
                description: "Former fashion tech executive with 10+ years in e-commerce innovation."
              },
              {
                name: "Marcus Rodriguez",
                role: "CTO & Co-Founder",
                description: "AI researcher and former Google engineer specializing in computer vision."
              },
              {
                name: "Emily Johnson",
                role: "Head of Design",
                description: "Fashion designer and UX expert passionate about inclusive design."
              },
              {
                name: "David Kim",
                role: "Lead AI Engineer",
                description: "Machine learning specialist focused on 3D modeling and virtual try-on."
              },
              {
                name: "Lisa Wang",
                role: "Head of Marketing",
                description: "Digital marketing expert with deep experience in fashion and lifestyle brands."
              },
              {
                name: "Alex Thompson",
                role: "Head of Operations",
                description: "Operations specialist ensuring smooth customer experiences and logistics."
              }
            ].map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-shadow duration-300"
              >
                <div className="w-20 h-20 bg-gradient-to-br from-primary-200 to-primary-300 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-primary-700 text-xl font-bold">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 text-center mb-1">
                  {member.name}
                </h3>
                <p className="text-primary-600 text-center mb-3 font-medium">
                  {member.role}
                </p>
                <p className="text-gray-600 text-center text-sm leading-relaxed">
                  {member.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-display font-bold text-white mb-6">
              Ready to Experience the Future of Fashion?
            </h2>
            <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
              Join thousands of customers who are already using our AI-powered virtual try-on technology 
              to find their perfect style.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/"
                className="bg-white text-primary-600 font-semibold py-3 px-8 rounded-lg hover:bg-gray-100 transition-colors duration-200"
              >
                Start Shopping
              </a>
              <a
                href="/contact"
                className="border-2 border-white text-white font-semibold py-3 px-8 rounded-lg hover:bg-white hover:text-primary-600 transition-colors duration-200"
              >
                Contact Us
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
