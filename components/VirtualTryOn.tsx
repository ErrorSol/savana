'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { XMarkIcon, UserIcon, CameraIcon, SparklesIcon } from '@heroicons/react/24/outline'

interface VirtualTryOnProps {
  onClose: () => void
  selectedProduct?: any
}

interface BodyMeasurements {
  chest: number
  waist: number
  hips: number
  height: number
  weight: number
  shoulderWidth: number
}

export default function VirtualTryOn({ onClose, selectedProduct }: VirtualTryOnProps) {
  const [step, setStep] = useState(1)
  const [measurements, setMeasurements] = useState<BodyMeasurements>({
    chest: 0,
    waist: 0,
    hips: 0,
    height: 0,
    weight: 0,
    shoulderWidth: 0
  })
  const [avatarImage, setAvatarImage] = useState<string | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)

  const handleMeasurementChange = (field: keyof BodyMeasurements, value: number) => {
    setMeasurements(prev => ({ ...prev, [field]: value }))
  }

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setAvatarImage(e.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const generateAvatar = async () => {
    setIsGenerating(true)
    // Simulate AI processing
    await new Promise(resolve => setTimeout(resolve, 3000))
    setIsGenerating(false)
    setStep(3)
  }

  const steps = [
    { id: 1, title: 'Body Measurements', description: 'Enter your measurements for accurate fitting' },
    { id: 2, title: 'Upload Photo', description: 'Add a photo for personalized avatar' },
    { id: 3, title: 'Try On Outfits', description: 'See how clothes look on your avatar' }
  ]

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <div>
              <h2 className="text-2xl font-display font-bold text-gray-900">Virtual Try-On</h2>
              <p className="text-gray-600">Create your personalized avatar and try on outfits</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors duration-200"
            >
              <XMarkIcon className="h-6 w-6 text-gray-500" />
            </button>
          </div>

          {/* Progress Steps */}
          <div className="px-6 py-4 bg-gray-50">
            <div className="flex items-center justify-between">
              {steps.map((stepItem, index) => (
                <div key={stepItem.id} className="flex items-center">
                  <div className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-medium ${
                    step >= stepItem.id 
                      ? 'bg-primary-500 text-white' 
                      : 'bg-gray-300 text-gray-600'
                  }`}>
                    {stepItem.id}
                  </div>
                  <div className="ml-3">
                    <div className={`text-sm font-medium ${
                      step >= stepItem.id ? 'text-gray-900' : 'text-gray-500'
                    }`}>
                      {stepItem.title}
                    </div>
                    <div className="text-xs text-gray-500">{stepItem.description}</div>
                  </div>
                  {index < steps.length - 1 && (
                    <div className={`ml-6 w-16 h-0.5 ${
                      step > stepItem.id ? 'bg-primary-500' : 'bg-gray-300'
                    }`} />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="p-6 overflow-y-auto max-h-[60vh]">
            {step === 1 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <div className="text-center mb-8">
                  <UserIcon className="h-16 w-16 text-primary-500 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Body Measurements</h3>
                  <p className="text-gray-600">Enter your measurements for the most accurate virtual fitting</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {Object.entries(measurements).map(([key, value]) => (
                    <div key={key} className="space-y-2">
                      <label className="block text-sm font-medium text-gray-700 capitalize">
                        {key.replace(/([A-Z])/g, ' $1').trim()} (cm)
                      </label>
                      <input
                        type="number"
                        value={value || ''}
                        onChange={(e) => handleMeasurementChange(key as keyof BodyMeasurements, Number(e.target.value))}
                        className="input-field"
                        placeholder={`Enter ${key.replace(/([A-Z])/g, ' $1').trim()}`}
                        min="0"
                        max="300"
                      />
                    </div>
                  ))}
                </div>

                <div className="flex justify-end">
                  <button
                    onClick={() => setStep(2)}
                    disabled={Object.values(measurements).some(val => val === 0)}
                    className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Next Step
                  </button>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <div className="text-center mb-8">
                  <CameraIcon className="h-16 w-16 text-primary-500 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Upload Your Photo</h3>
                  <p className="text-gray-600">Add a photo to create a more personalized avatar (optional)</p>
                </div>

                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                  {avatarImage ? (
                    <div className="space-y-4">
                      <img
                        src={avatarImage}
                        alt="Uploaded avatar"
                        className="w-32 h-32 object-cover rounded-full mx-auto"
                      />
                      <p className="text-sm text-gray-600">Photo uploaded successfully</p>
                      <button
                        onClick={() => setAvatarImage(null)}
                        className="text-sm text-red-600 hover:text-red-700"
                      >
                        Remove photo
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <CameraIcon className="h-12 w-12 text-gray-400 mx-auto" />
                      <div>
                        <label htmlFor="avatar-upload" className="btn-primary cursor-pointer">
                          Choose Photo
                        </label>
                        <input
                          id="avatar-upload"
                          type="file"
                          accept="image/*"
                          onChange={handleImageUpload}
                          className="hidden"
                        />
                      </div>
                      <p className="text-sm text-gray-500">or drag and drop</p>
                    </div>
                  )}
                </div>

                <div className="flex justify-between">
                  <button
                    onClick={() => setStep(1)}
                    className="btn-secondary"
                  >
                    Back
                  </button>
                  <button
                    onClick={generateAvatar}
                    className="btn-primary flex items-center space-x-2"
                  >
                    <SparklesIcon className="h-5 w-5" />
                    <span>Generate Avatar</span>
                  </button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <div className="text-center mb-8">
                  <SparklesIcon className="h-16 w-16 text-primary-500 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Your Avatar is Ready!</h3>
                  <p className="text-gray-600">Try on different outfits and see how they look on your personalized avatar</p>
                </div>

                {isGenerating ? (
                  <div className="text-center py-12">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500 mx-auto mb-4"></div>
                    <p className="text-gray-600">Generating your personalized avatar...</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Avatar Display */}
                    <div className="space-y-4">
                      <h4 className="text-lg font-semibold text-gray-900">Your Avatar</h4>
                      <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl p-8 text-center">
                        <div className="w-48 h-48 bg-gradient-to-br from-primary-200 to-primary-300 rounded-full mx-auto flex items-center justify-center mb-4">
                          <UserIcon className="h-24 w-24 text-primary-600" />
                        </div>
                        <div className="space-y-2">
                          <h5 className="text-lg font-semibold text-gray-800">Personalized Model</h5>
                          <p className="text-gray-600">Based on your measurements</p>
                        </div>
                      </div>
                    </div>

                    {/* Try On Controls */}
                    <div className="space-y-4">
                      <h4 className="text-lg font-semibold text-gray-900">Try On Outfits</h4>
                      <div className="space-y-3">
                        <button className="w-full btn-primary">
                          Try Selected Outfit
                        </button>
                        <button className="w-full btn-secondary">
                          Browse More Outfits
                        </button>
                        <button className="w-full btn-secondary">
                          Accessories
                        </button>
                      </div>
                      
                      {selectedProduct && (
                        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                          <h5 className="font-medium text-gray-900 mb-2">Selected Product</h5>
                          <div className="flex items-center space-x-3">
                            <div className="w-12 h-12 bg-gray-200 rounded"></div>
                            <div>
                              <p className="text-sm font-medium text-gray-900">{selectedProduct.name}</p>
                              <p className="text-sm text-gray-600">${selectedProduct.price}</p>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                <div className="flex justify-between">
                  <button
                    onClick={() => setStep(2)}
                    className="btn-secondary"
                  >
                    Back
                  </button>
                  <button
                    onClick={onClose}
                    className="btn-primary"
                  >
                    Start Shopping
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
