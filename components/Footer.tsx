'use client'

import { Phone, Mail, MapPin, Clock, Facebook, Twitter, Instagram, Linkedin, Shield, Award, Users, Heart } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-white">
      {/* Trust Indicators */}
      <div className="bg-gray-800 py-4">
        <div className="container mx-auto px-4">
          <div className="flex justify-center items-center space-x-8 text-center">
            <div className="flex items-center space-x-2">
              <Shield className="w-4 h-4 text-hospital-green-400" />
              <span className="text-xs text-gray-300">JCI Accredited</span>
            </div>
            <div className="flex items-center space-x-2">
              <Award className="w-4 h-4 text-hospital-green-400" />
              <span className="text-xs text-gray-300">25+ Years</span>
            </div>
            <div className="flex items-center space-x-2">
              <Users className="w-4 h-4 text-hospital-green-400" />
              <span className="text-xs text-gray-300">50+ Specialists</span>
            </div>
            <div className="flex items-center space-x-2">
              <Heart className="w-4 h-4 text-hospital-green-400" />
              <span className="text-xs text-gray-300">10k+ Patients</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 sm:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {/* Hospital Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-hospital-green-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">E</span>
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-bold">Edinam Hospital</h3>
                <p className="text-xs sm:text-sm text-gray-400">Excellence in Healthcare</p>
              </div>
            </div>
            <p className="text-gray-300 text-xs sm:text-sm leading-relaxed">
              Providing world-class healthcare services with compassion, 
              innovation, and excellence since 1995.
            </p>
            <div className="flex space-x-3 sm:space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200 p-1">
                <Facebook className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200 p-1">
                <Twitter className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200 p-1">
                <Instagram className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200 p-1">
                <Linkedin className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-base sm:text-lg font-semibold">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#home" className="text-gray-300 hover:text-white transition-colors duration-200 text-sm">
                  Home
                </a>
              </li>
              <li>
                <a href="#services" className="text-gray-300 hover:text-white transition-colors duration-200 text-sm">
                  Our Services
                </a>
              </li>
              <li>
                <a href="#appointments" className="text-gray-300 hover:text-white transition-colors duration-200 text-sm">
                  Book Appointment
                </a>
              </li>
              <li>
                <a href="#faq" className="text-gray-300 hover:text-white transition-colors duration-200 text-sm">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#vr-tour" className="text-gray-300 hover:text-white transition-colors duration-200 text-sm">
                  Virtual Tour
                </a>
              </li>
              <li>
                <a href="#pharmacy" className="text-gray-300 hover:text-white transition-colors duration-200 text-sm">
                  Pharmacy
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors duration-200 text-sm">
                  Patient Portal
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="text-base sm:text-lg font-semibold">Our Services</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors duration-200 text-sm">
                  Emergency Care
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors duration-200 text-sm">
                  Cardiology
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors duration-200 text-sm">
                  Neurology
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors duration-200 text-sm">
                  Pediatrics
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors duration-200 text-sm">
                  Orthopedics
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors duration-200 text-sm">
                  Pharmacy Services
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors duration-200 text-sm">
                  Telemedicine
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-base sm:text-lg font-semibold">Contact Information</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-hospital-green-400" />
                <span className="text-gray-300 text-sm">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-hospital-green-400" />
                <span className="text-gray-300 text-sm">info@edinhospital.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="w-4 h-4 text-hospital-green-400" />
                <span className="text-gray-300 text-sm">123 Hospital Drive, Medical City</span>
              </div>
              <div className="flex items-center space-x-3">
                <Clock className="w-4 h-4 text-hospital-green-400" />
                <span className="text-gray-300 text-sm">24/7 Emergency Care</span>
              </div>
              <div className="pt-1">
                <p className="text-xs text-gray-400">
                  Emergency: <span className="text-red-400 font-semibold">911</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 mt-6 sm:mt-8 pt-4 sm:pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-3 md:space-y-0">
            <div className="text-gray-400 text-xs sm:text-sm text-center md:text-left">
              © {currentYear} Edinam Hospital. All rights reserved.
            </div>
            <div className="flex flex-wrap justify-center gap-3 sm:gap-4 text-xs sm:text-sm">
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">
                Terms of Service
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">
                HIPAA Notice
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
} 