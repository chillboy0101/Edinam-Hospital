'use client'

import { useState } from 'react'
import { Menu, X, Phone, MapPin, Clock } from 'lucide-react'

interface HeaderProps {
  showHeaderBookButton?: boolean
}

export default function Header({ showHeaderBookButton = true }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navigation = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'Appointments', href: '#appointments' },
    { name: 'FAQ', href: '#faq' },
    { name: 'VR Tour', href: '#vr-tour' },
    { name: 'Pharmacy', href: '#pharmacy' },
  ]

  const scrollToSection = (href: string) => {
    const section = document.querySelector(href)
    if (section) {
      section.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      })
    }
    setIsMenuOpen(false)
  }

  const scrollToAppointments = () => {
    const appointmentSection = document.getElementById('appointments')
    if (appointmentSection) {
      appointmentSection.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      })
    }
    setIsMenuOpen(false)
  }

  return (
    <header className="bg-white shadow-lg sticky top-0 z-40">
      {/* Top Bar */}
      <div className="bg-hospital-green-600 text-white py-2">
        <div className="container mx-auto px-4 flex flex-col sm:flex-row justify-between items-center text-xs sm:text-sm">
          <div className="flex flex-col sm:flex-row items-center space-y-1 sm:space-y-0 sm:space-x-6">
            <div className="flex items-center space-x-2">
              <Phone className="w-3 h-3 sm:w-4 sm:h-4" />
              <span>+1 (555) 123-4567</span>
            </div>
            <div className="flex items-center space-x-2">
              <MapPin className="w-3 h-3 sm:w-4 sm:h-4" />
              <span className="hidden sm:inline">123 Hospital Drive, Medical City</span>
              <span className="sm:hidden">Medical City</span>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Clock className="w-3 h-3 sm:w-4 sm:h-4" />
            <span>24/7 Emergency Care</span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="container mx-auto px-4 py-3 sm:py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            <div 
              className="logo-3d w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-hospital-green-500 to-hospital-green-600 rounded-full flex items-center justify-center cursor-pointer shadow-lg"
              style={{
                animation: 'logoFloat 4s ease-in-out infinite'
              }}
            >
              <span 
                className="text-white font-bold text-lg sm:text-xl select-none"
                style={{
                  backfaceVisibility: 'hidden',
                  transform: 'translateZ(25px)',
                  textShadow: '0 2px 4px rgba(0,0,0,0.3)'
                }}
              >
                E
              </span>
            </div>
            <div>
              <h1 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900">Edinam Hospital</h1>
              <p className="text-xs sm:text-sm text-gray-600">Excellence in Healthcare</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-6 lg:space-x-8">
            {navigation.map((item) => (
              <button
                key={item.name}
                onClick={() => scrollToSection(item.href)}
                className="text-gray-700 hover:text-hospital-green-600 font-medium transition-colors duration-200 text-sm lg:text-base"
              >
                {item.name}
              </button>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block">
            {showHeaderBookButton && (
              <button 
                onClick={scrollToAppointments}
                className="logo-3d bg-gradient-to-r from-hospital-green-500 to-hospital-green-600 hover:from-hospital-green-600 hover:to-hospital-green-700 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-medium shadow-lg cursor-pointer text-sm sm:text-base"
                style={{
                  animation: 'logoFloat 3s ease-in-out infinite',
                  transformStyle: 'preserve-3d',
                  perspective: '1000px'
                }}
              >
                <span 
                  className="select-none"
                  style={{
                    backfaceVisibility: 'hidden',
                    transform: 'translateZ(10px)',
                    textShadow: '0 1px 2px rgba(0,0,0,0.3)'
                  }}
                >
                  Book Appointment
                </span>
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-1"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="w-5 h-5 sm:w-6 sm:h-6 text-gray-700" />
            ) : (
              <Menu className="w-5 h-5 sm:w-6 sm:h-6 text-gray-700" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden mt-3 sm:mt-4 pb-3 sm:pb-4 border-t border-gray-200">
            <nav className="flex flex-col space-y-3 sm:space-y-4 pt-3 sm:pt-4">
              {navigation.map((item) => (
                <button
                  key={item.name}
                  onClick={() => scrollToSection(item.href)}
                  className="text-gray-700 hover:text-hospital-green-600 font-medium transition-colors duration-200 text-left text-sm sm:text-base py-2"
                >
                  {item.name}
                </button>
              ))}
              {showHeaderBookButton && (
                <button 
                  onClick={scrollToAppointments}
                  className="logo-3d bg-gradient-to-r from-hospital-green-500 to-hospital-green-600 hover:from-hospital-green-600 hover:to-hospital-green-700 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-medium w-fit shadow-lg cursor-pointer text-sm sm:text-base"
                  style={{
                    animation: 'logoFloat 3s ease-in-out infinite',
                    transformStyle: 'preserve-3d',
                    perspective: '1000px'
                  }}
                >
                  <span 
                    className="select-none"
                    style={{
                      backfaceVisibility: 'hidden',
                      transform: 'translateZ(10px)',
                      textShadow: '0 1px 2px rgba(0,0,0,0.3)'
                    }}
                  >
                    Book Appointment
                  </span>
                </button>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  )
} 