'use client'

import { ArrowRight, Play, Shield, Heart, Users } from 'lucide-react'
import { useState, useEffect } from 'react'

export default function Hero() {
  const [isVideoOpen, setIsVideoOpen] = useState(false)

  // Lock body scroll when modal is open
  useEffect(() => {
    let savedScrollY = 0

    if (isVideoOpen) {
      // Store current scroll position
      savedScrollY = window.scrollY
      document.body.style.position = 'fixed'
      document.body.style.top = `-${savedScrollY}px`
      document.body.style.width = '100%'
      document.body.style.overflow = 'hidden'
    } else {
      // Restore scroll position
      const scrollY = document.body.style.top
      document.body.style.position = ''
      document.body.style.top = ''
      document.body.style.width = ''
      document.body.style.overflow = ''
      
      // Restore the exact position
      if (scrollY) {
        const savedPosition = parseInt(scrollY.replace('px', '')) * -1
        window.scrollTo(0, savedPosition)
      }
    }

    // Cleanup on unmount
    return () => {
      document.body.style.position = ''
      document.body.style.top = ''
      document.body.style.width = ''
      document.body.style.overflow = ''
    }
  }, [isVideoOpen])

  const scrollToAppointments = () => {
    const appointmentSection = document.getElementById('appointments')
    if (appointmentSection) {
      appointmentSection.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      })
    }
  }

  const openVideo = () => {
    setIsVideoOpen(true)
  }

  const closeVideo = () => {
    setIsVideoOpen(false)
  }

  // Close modal when clicking outside
  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      closeVideo()
    }
  }

  // Close modal with Escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isVideoOpen) {
        closeVideo()
      }
    }

    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [isVideoOpen])

  return (
    <section id="home" className="relative bg-gradient-to-br from-hospital-green-50 to-white py-12 sm:py-16 lg:py-20">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6 sm:space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-2 bg-hospital-green-100 text-hospital-green-700 px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-medium">
                <Shield className="w-3 h-3 sm:w-4 sm:h-4" />
                <span>Trusted Healthcare Provider</span>
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Your Health is Our
                <span className="text-hospital-green-600"> Priority</span>
              </h1>
              <p className="text-base sm:text-lg lg:text-xl text-gray-600 leading-relaxed">
                Experience world-class healthcare with state-of-the-art facilities, 
                expert medical professionals, and compassionate care at Edinam Hospital.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 sm:gap-6 py-4 sm:py-6">
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-bold text-hospital-green-600">50+</div>
                <div className="text-xs sm:text-sm text-gray-600">Specialists</div>
              </div>
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-bold text-hospital-green-600">10k+</div>
                <div className="text-xs sm:text-sm text-gray-600">Patients Served</div>
              </div>
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-bold text-hospital-green-600">24/7</div>
                <div className="text-xs sm:text-sm text-gray-600">Emergency Care</div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <button 
                onClick={scrollToAppointments}
                className="bg-hospital-green-500 hover:bg-hospital-green-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold text-base sm:text-lg transition-all duration-300 flex items-center justify-center space-x-2 group shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                <span>Book Appointment</span>
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button 
                onClick={openVideo}
                className="border-2 border-hospital-green-500 text-hospital-green-600 hover:bg-hospital-green-500 hover:text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold text-base sm:text-lg transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                <Play className="w-4 h-4 sm:w-5 sm:h-5" />
                <span>Watch Video</span>
              </button>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-2 sm:space-y-0 sm:space-x-6 pt-4">
              <div className="flex items-center space-x-2">
                <Heart className="w-4 h-4 sm:w-5 sm:h-5 text-red-500" />
                <span className="text-xs sm:text-sm text-gray-600">Compassionate Care</span>
              </div>
              <div className="flex items-center space-x-2">
                <Users className="w-4 h-4 sm:w-5 sm:h-5 text-blue-500" />
                <span className="text-xs sm:text-sm text-gray-600">Expert Team</span>
              </div>
            </div>
          </div>

          {/* Right Content - Hero Image */}
          <div className="relative order-first lg:order-last">
            <div className="relative z-10">
              <div className="bg-gradient-to-br from-hospital-green-400 to-hospital-green-600 rounded-xl sm:rounded-2xl p-6 sm:p-8 text-white shadow-2xl">
                <div className="space-y-4 sm:space-y-6">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/20 rounded-full flex items-center justify-center">
                      <Shield className="w-5 h-5 sm:w-6 sm:h-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-sm sm:text-base">Emergency Care</h3>
                      <p className="text-xs sm:text-sm opacity-90">Available 24/7</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/20 rounded-full flex items-center justify-center">
                      <Heart className="w-5 h-5 sm:w-6 sm:h-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-sm sm:text-base">Patient Care</h3>
                      <p className="text-xs sm:text-sm opacity-90">Personalized treatment</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/20 rounded-full flex items-center justify-center">
                      <Users className="w-5 h-5 sm:w-6 sm:h-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-sm sm:text-base">Expert Team</h3>
                      <p className="text-xs sm:text-sm opacity-90">50+ specialists</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Decorative Elements */}
            <div className="absolute -top-2 -right-2 sm:-top-4 sm:-right-4 w-16 h-16 sm:w-24 sm:h-24 bg-hospital-green-200 rounded-full opacity-50"></div>
            <div className="absolute -bottom-2 -left-2 sm:-bottom-4 sm:-left-4 w-12 h-12 sm:w-16 sm:h-16 bg-hospital-green-300 rounded-full opacity-50"></div>
          </div>
        </div>
      </div>

      {/* Video Modal */}
      {isVideoOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-2 sm:p-4"
          onClick={handleBackdropClick}
        >
          <div className="bg-white rounded-xl sm:rounded-2xl max-w-4xl w-full max-h-[90vh] sm:max-h-[80vh] overflow-hidden">
            <div className="flex justify-between items-center p-4 sm:p-6 border-b border-gray-200">
              <h3 className="text-lg sm:text-xl font-bold text-gray-900">Edinam Hospital Introduction</h3>
              <button
                onClick={closeVideo}
                className="text-gray-500 hover:text-gray-700 transition-colors duration-200 p-1"
              >
                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="p-4 sm:p-6">
              <div className="aspect-video bg-gray-100 rounded-lg flex items-center justify-center">
                <div className="text-center px-2 sm:px-0">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 bg-hospital-green-500 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                    <Play className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
                  </div>
                  <h4 className="text-base sm:text-lg font-semibold text-gray-900 mb-2">Hospital Introduction Video</h4>
                  <p className="text-sm sm:text-base text-gray-600 mb-3 sm:mb-4">
                    Watch our comprehensive introduction to Edinam Hospital's facilities, 
                    services, and commitment to patient care.
                  </p>
                  <div className="text-xs sm:text-sm text-gray-500 space-y-1">
                    <p>• State-of-the-art medical facilities</p>
                    <p>• Expert medical professionals</p>
                    <p>• Patient-centered care approach</p>
                    <p>• 24/7 emergency services</p>
                  </div>
                </div>
              </div>
              <div className="mt-4 sm:mt-6 flex justify-center">
                <button
                  onClick={closeVideo}
                  className="bg-hospital-green-500 hover:bg-hospital-green-600 text-white px-4 sm:px-6 py-2 rounded-lg font-medium transition-colors duration-200 text-sm sm:text-base"
                >
                  Close Video
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
} 