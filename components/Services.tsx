'use client'

import { Heart, Brain, Eye, Baby, Bone, Stethoscope, Pill, Activity } from 'lucide-react'

export default function Services() {
  const services = [
    {
      icon: Heart,
      title: 'Cardiology',
      description: 'Comprehensive heart care with advanced diagnostic and treatment options.',
      color: 'text-red-500',
      bgColor: 'bg-red-50'
    },
    {
      icon: Brain,
      title: 'Neurology',
      description: 'Expert neurological care for complex brain and nervous system conditions.',
      color: 'text-blue-500',
      bgColor: 'bg-blue-50'
    },
    {
      icon: Eye,
      title: 'Ophthalmology',
      description: 'Complete eye care services from routine checkups to advanced surgeries.',
      color: 'text-purple-500',
      bgColor: 'bg-purple-50'
    },
    {
      icon: Baby,
      title: 'Pediatrics',
      description: 'Specialized care for children with child-friendly environment and expertise.',
      color: 'text-pink-500',
      bgColor: 'bg-pink-50'
    },
    {
      icon: Bone,
      title: 'Orthopedics',
      description: 'Advanced bone and joint care with surgical and non-surgical treatments.',
      color: 'text-orange-500',
      bgColor: 'bg-orange-50'
    },
    {
      icon: Stethoscope,
      title: 'General Medicine',
      description: 'Comprehensive primary care for all ages and medical conditions.',
      color: 'text-hospital-green-500',
      bgColor: 'bg-hospital-green-50'
    },
    {
      icon: Pill,
      title: 'Pharmacy',
      description: 'Full-service pharmacy with prescription and over-the-counter medications.',
      color: 'text-teal-500',
      bgColor: 'bg-teal-50'
    },
    {
      icon: Activity,
      title: 'Emergency Care',
      description: '24/7 emergency services with rapid response and critical care.',
      color: 'text-red-600',
      bgColor: 'bg-red-50'
    }
  ]

  const scrollToServices = () => {
    const servicesSection = document.getElementById('services')
    if (servicesSection) {
      servicesSection.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      })
    }
  }

  const scrollToContact = () => {
    const footerSection = document.querySelector('footer')
    if (footerSection) {
      footerSection.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      })
    }
  }

  return (
    <section id="services" className="py-12 sm:py-16 lg:py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Our Medical Services
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto px-4">
            We provide comprehensive healthcare services across all major medical specialties 
            with state-of-the-art facilities and expert medical professionals.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-4 sm:p-6 shadow-lg hover:shadow-xl transition-all duration-300 group cursor-pointer"
            >
              <div className={`w-10 h-10 sm:w-12 sm:h-12 ${service.bgColor} rounded-lg flex items-center justify-center mb-3 sm:mb-4 group-hover:scale-110 transition-transform`}>
                <service.icon className={`w-5 h-5 sm:w-6 sm:h-6 ${service.color}`} />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">
                {service.title}
              </h3>
              <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        {/* Additional Services CTA */}
        <div className="text-center mt-8 sm:mt-12">
          <div className="bg-white rounded-xl sm:rounded-2xl p-6 sm:p-8 shadow-lg max-w-4xl mx-auto">
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">
              Need a Specialized Service?
            </h3>
            <p className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6 px-2">
              We offer many more specialized services. Contact us to learn about our complete 
              range of medical services and find the right specialist for your needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
              <button 
                onClick={scrollToServices}
                className="bg-hospital-green-500 hover:bg-hospital-green-600 text-white px-6 sm:px-8 py-3 rounded-lg font-semibold transition-colors duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 text-sm sm:text-base"
              >
                View All Services
              </button>
              <button 
                onClick={scrollToContact}
                className="border-2 border-hospital-green-500 text-hospital-green-600 hover:bg-hospital-green-500 hover:text-white px-6 sm:px-8 py-3 rounded-lg font-semibold transition-colors duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 text-sm sm:text-base"
              >
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
} 