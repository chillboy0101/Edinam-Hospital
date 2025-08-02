'use client'

import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'

interface FAQProps {
  onOpenChat?: () => void
}

export default function FAQ({ onOpenChat }: FAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const faqs = [
    {
      question: "How do I book an appointment?",
      answer: "You can book an appointment through our online booking system, by calling our appointment line at +1 (555) 123-4567, or by visiting our hospital in person. Our online system is available 24/7 for your convenience."
    },
    {
      question: "What insurance plans do you accept?",
      answer: "We accept most major insurance plans including Medicare, Medicaid, and private insurance providers. Please contact our billing department to verify your specific insurance coverage before your appointment."
    },
    {
      question: "What are your operating hours?",
      answer: "Our main hospital operates Monday through Friday from 8:00 AM to 6:00 PM, and Saturdays from 9:00 AM to 2:00 PM. Our emergency department is open 24/7 for urgent care needs."
    },
    {
      question: "Do you offer emergency services?",
      answer: "Yes, we have a fully equipped emergency department that operates 24/7. Our emergency team is staffed with experienced physicians and nurses ready to handle all types of medical emergencies."
    },
    {
      question: "Can I get my prescription medications from your pharmacy?",
      answer: "Yes, our in-house pharmacy offers both prescription and over-the-counter medications. You can also order medications online through our pharmacy ordering system for pickup or delivery."
    },
    {
      question: "What should I bring to my appointment?",
      answer: "Please bring your photo ID, insurance card, list of current medications, and any relevant medical records. For new patients, please arrive 15 minutes early to complete registration forms."
    },
    {
      question: "Do you offer virtual consultations?",
      answer: "Yes, we offer telemedicine appointments for many types of consultations. These can be scheduled through our online booking system and are conducted via secure video conferencing."
    },
    {
      question: "How can I access my medical records?",
      answer: "You can access your medical records through our patient portal. If you don't have an account, please contact our medical records department to set up access to your digital health records."
    },
    {
      question: "What parking options are available?",
      answer: "We offer free parking for all patients and visitors. There are designated parking areas near the main entrance, and we also provide valet parking services for patients with mobility challenges."
    },
    {
      question: "Do you have a cafeteria or food services?",
      answer: "Yes, we have a cafeteria that serves breakfast, lunch, and dinner. We also have a coffee shop and vending machines throughout the hospital for snacks and beverages."
    }
  ]

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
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

  const handleLiveChat = () => {
    if (onOpenChat) {
      onOpenChat()
    }
  }

  return (
    <section id="faq" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Find answers to common questions about our services, appointments, 
            and hospital policies. Can't find what you're looking for? Contact us directly.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white rounded-lg shadow-md overflow-hidden"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50 transition-colors duration-200"
                >
                  <h3 className="text-lg font-semibold text-gray-900 pr-4">
                    {faq.question}
                  </h3>
                  {openIndex === index ? (
                    <ChevronUp className="w-5 h-5 text-hospital-green-600 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />
                  )}
                </button>
                
                {openIndex === index && (
                  <div className="px-6 pb-4">
                    <div className="border-t border-gray-200 pt-4">
                      <p className="text-gray-600 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Contact CTA */}
          <div className="text-center mt-12">
            <div className="bg-hospital-green-50 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Still Have Questions?
              </h3>
              <p className="text-gray-600 mb-6">
                Our team is here to help. Contact us directly for personalized assistance 
                with any questions about our services or your care.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button 
                  onClick={scrollToContact}
                  className="bg-hospital-green-500 hover:bg-hospital-green-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
                >
                  Contact Us
                </button>
                <button 
                  onClick={(e) => {
                    e.preventDefault()
                    e.stopPropagation()
                    handleLiveChat()
                  }}
                  className="border-2 border-hospital-green-500 text-hospital-green-600 hover:bg-hospital-green-500 hover:text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
                >
                  Live Chat
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
} 