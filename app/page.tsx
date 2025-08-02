'use client'

import { useState, useEffect } from 'react'
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Services from '@/components/Services'
import AppointmentBooking from '@/components/AppointmentBooking'
import FAQ from '@/components/FAQ'
import VRTour from '@/components/VRTour'
import Pharmacy from '@/components/Pharmacy'
import Chatbot from '@/components/Chatbot'
import Footer from '@/components/Footer'
import { Calendar, MessageCircle, ArrowUp, Loader2 } from 'lucide-react'

export default function Home() {
  const [isChatOpen, setIsChatOpen] = useState(false)
  const [showFloatingButton, setShowFloatingButton] = useState(false)
  const [showScrollToTop, setShowScrollToTop] = useState(false)
  const [isAnyModalOpen, setIsAnyModalOpen] = useState(false)
  const [isVRTourSectionVisible, setIsVRTourSectionVisible] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)

  // Track when any modal is open
  useEffect(() => {
    const checkForModals = () => {
      // Check if any modal elements are visible
      const modalElements = document.querySelectorAll('[class*="fixed inset-0"]')
      const hasOpenModal = Array.from(modalElements).some(el => 
        el.classList.contains('flex') || 
        window.getComputedStyle(el).display !== 'none'
      )
      setIsAnyModalOpen(hasOpenModal)
    }

    // Check initially
    checkForModals()

    // Set up observer to watch for modal changes
    const observer = new MutationObserver(checkForModals)
    observer.observe(document.body, { 
      childList: true, 
      subtree: true,
      attributes: true,
      attributeFilter: ['class', 'style']
    })

    return () => observer.disconnect()
  }, [])

  // Track when VRTour green banner is visible
  useEffect(() => {
    const checkGreenBanner = () => {
      // Look for the specific green banner with Book Appointment button
      const greenBanners = document.querySelectorAll('[class*="bg-gradient-to-r from-hospital-green-500"]')
      let isBannerVisible = false
      
      greenBanners.forEach(banner => {
        const rect = banner.getBoundingClientRect()
        const isVisible = rect.top < window.innerHeight && rect.bottom > 0
        if (isVisible) {
          isBannerVisible = true
        }
      })
      
      setIsVRTourSectionVisible(isBannerVisible)
    }

    // Check initially
    checkGreenBanner()

    // Check on scroll
    window.addEventListener('scroll', checkGreenBanner)
    return () => window.removeEventListener('scroll', checkGreenBanner)
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY
      setShowFloatingButton(scrollY > 300)
      setShowScrollToTop(scrollY > 500)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Simulate loading state
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  const scrollToAppointments = () => {
    const appointmentSection = document.getElementById('appointments')
    if (appointmentSection) {
      appointmentSection.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      })
    }
  }

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 bg-hospital-green-500 rounded-full flex items-center justify-center mx-auto">
            <Loader2 className="w-8 h-8 text-white animate-spin" />
          </div>
          <h2 className="text-xl font-semibold text-gray-900">Loading Edinam Hospital</h2>
          <p className="text-gray-600">Please wait while we prepare your healthcare experience...</p>
        </div>
      </div>
    )
  }

  if (hasError) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center space-y-4 max-w-md mx-auto px-4">
          <div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center mx-auto">
            <span className="text-white text-2xl">⚠️</span>
          </div>
          <h2 className="text-xl font-semibold text-gray-900">Something went wrong</h2>
          <p className="text-gray-600">We're experiencing technical difficulties. Please try refreshing the page or contact us for assistance.</p>
          <button 
            onClick={() => window.location.reload()}
            className="bg-hospital-green-500 hover:bg-hospital-green-600 text-white px-6 py-2 rounded-lg font-semibold transition-colors duration-200"
          >
            Refresh Page
          </button>
        </div>
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-white">
      <Header showHeaderBookButton={!showFloatingButton} />
      <Hero />
      <Services />
      <AppointmentBooking />
      <FAQ onOpenChat={() => setIsChatOpen(true)} />
      <VRTour />
      <Pharmacy />
      <Footer />

      {/* Floating Book Appointment Button */}
      {showFloatingButton && !isAnyModalOpen && !isVRTourSectionVisible && (
        <button
          onClick={(e) => {
            e.preventDefault()
            e.stopPropagation()
            scrollToAppointments()
          }}
          className="fixed bottom-20 sm:bottom-24 right-4 sm:right-6 bg-hospital-green-500 hover:bg-hospital-green-600 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-full shadow-lg transition-all duration-300 z-50 flex items-center space-x-2 group transform hover:scale-105"
          aria-label="Book Appointment"
        >
          <Calendar className="w-4 h-4 sm:w-5 sm:h-5" />
          <span className="font-semibold text-sm sm:text-base">Book Now</span>
        </button>
      )}

      {/* Scroll to Top Button */}
      {showScrollToTop && !isAnyModalOpen && (
        <button
          onClick={(e) => {
            e.preventDefault()
            e.stopPropagation()
            scrollToTop()
          }}
          className="fixed bottom-32 sm:bottom-40 right-4 sm:right-6 bg-hospital-green-500 hover:bg-hospital-green-600 text-white p-3 sm:p-4 rounded-full shadow-lg transition-all duration-300 z-50 transform hover:scale-105"
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>
      )}

      {/* Floating Chat Button */}
      {!isAnyModalOpen && (
        <button
          onClick={(e) => {
            e.preventDefault()
            e.stopPropagation()
            setIsChatOpen(true)
          }}
          className="fixed bottom-4 sm:bottom-6 right-4 sm:right-6 bg-hospital-green-500 hover:bg-hospital-green-600 text-white p-3 sm:p-4 rounded-full shadow-lg transition-all duration-300 z-50 transform hover:scale-105"
          aria-label="Open chat"
          type="button"
        >
          <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>
      )}

      {/* Chatbot Modal */}
      {isChatOpen && (
        <Chatbot isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
      )}
    </main>
  )
} 