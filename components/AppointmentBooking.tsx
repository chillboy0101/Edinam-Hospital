'use client'

import { useState } from 'react'
import { Calendar, Clock, User, Phone, Mail, MapPin, CheckCircle, AlertCircle } from 'lucide-react'
import toast from 'react-hot-toast'

export default function AppointmentBooking() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    department: '',
    reason: '',
    insurance: '',
    emergency: false
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [errors, setErrors] = useState<{ [key: string]: string }>({})

  const departments = [
    'Cardiology',
    'Neurology',
    'Ophthalmology',
    'Pediatrics',
    'Orthopedics',
    'General Medicine',
    'Emergency Care',
    'Pharmacy'
  ]

  const timeSlots = [
    '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM',
    '11:00 AM', '11:30 AM', '02:00 PM', '02:30 PM',
    '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM'
  ]

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {}

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = 'Full name is required'
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters'
    } else if (!/^[a-zA-Z\s]+$/.test(formData.name.trim())) {
      newErrors.name = 'Name can only contain letters and spaces'
    }

    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address'
    }

    // Phone validation
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required'
    } else if (!/^[\+]?[1-9][\d]{0,15}$/.test(formData.phone.replace(/[\s\-\(\)]/g, ''))) {
      newErrors.phone = 'Please enter a valid phone number'
    }

    // Date validation
    if (!formData.date) {
      newErrors.date = 'Please select a date'
    } else {
      const selectedDate = new Date(formData.date)
      const today = new Date()
      today.setHours(0, 0, 0, 0)
      
      if (selectedDate < today) {
        newErrors.date = 'Appointment date cannot be in the past'
      }
      
      // Check if appointment is within reasonable future (e.g., 6 months)
      const sixMonthsFromNow = new Date()
      sixMonthsFromNow.setMonth(sixMonthsFromNow.getMonth() + 6)
      
      if (selectedDate > sixMonthsFromNow) {
        newErrors.date = 'Appointment date cannot be more than 6 months in the future'
      }
    }

    // Time validation
    if (!formData.time) {
      newErrors.time = 'Please select a time'
    }

    // Department validation
    if (!formData.department) {
      newErrors.department = 'Please select a department'
    }

    // Insurance validation (if provided)
    if (formData.insurance.trim() && formData.insurance.trim().length < 5) {
      newErrors.insurance = 'Insurance information seems incomplete'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target
    const checked = (e.target as HTMLInputElement).checked
    
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) {
      toast.error('Please fill in all required fields correctly')
      return
    }

    setIsSubmitting(true)

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000))

    // Success
    toast.success('Appointment booked successfully! We will contact you shortly.')
    setIsSubmitted(true)
    setIsSubmitting(false)
  }

  const getInputClassName = (fieldName: string) => {
    const baseClasses = "w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-hospital-green-500 focus:border-transparent transition-colors duration-200"
    return `${baseClasses} ${errors[fieldName] ? 'border-red-300 bg-red-50' : 'border-gray-300'}`
  }

  if (isSubmitted) {
    return (
      <section id="appointments" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <div className="w-20 h-20 bg-hospital-green-100 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce">
              <CheckCircle className="w-10 h-10 text-hospital-green-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Appointment Confirmed!
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Thank you for booking your appointment with Edinam Hospital. 
              We have sent a confirmation email with all the details.
            </p>
            <div className="bg-hospital-green-50 rounded-lg p-6 mb-8 border border-hospital-green-200">
              <h3 className="font-semibold text-gray-900 mb-4">Appointment Details:</h3>
              <div className="space-y-2 text-left">
                <p><strong>Name:</strong> {formData.name}</p>
                <p><strong>Date:</strong> {formData.date}</p>
                <p><strong>Time:</strong> {formData.time}</p>
                <p><strong>Department:</strong> {formData.department}</p>
                {formData.emergency && (
                  <p className="text-red-600 font-semibold">⚠️ Emergency Appointment</p>
                )}
              </div>
            </div>
            <button
              onClick={() => {
                setIsSubmitted(false)
                setFormData({
                  name: '',
                  email: '',
                  phone: '',
                  date: '',
                  time: '',
                  department: '',
                  reason: '',
                  insurance: '',
                  emergency: false
                })
                setErrors({})
              }}
              className="bg-hospital-green-500 hover:bg-hospital-green-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              Book Another Appointment
            </button>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="appointments" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Book Your Appointment
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Schedule your visit with our expert medical professionals. 
            Choose your preferred department, date, and time for a personalized healthcare experience.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Booking Form */}
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Appointment Details</h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Personal Information */}
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="appointmentName" className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    id="appointmentName"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className={getInputClassName('name')}
                    placeholder="Enter your full name"
                    autoComplete="given-name"
                  />
                  {errors.name && (
                    <p className="text-red-500 text-sm mt-1 flex items-center">
                      <AlertCircle className="w-4 h-4 mr-1" />
                      {errors.name}
                    </p>
                  )}
                </div>
                <div>
                  <label htmlFor="appointmentPhone" className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number *
                  </label>
                  <input
                    id="appointmentPhone"
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className={getInputClassName('phone')}
                    placeholder="Enter your phone number"
                    autoComplete="tel"
                  />
                  {errors.phone && (
                    <p className="text-red-500 text-sm mt-1 flex items-center">
                      <AlertCircle className="w-4 h-4 mr-1" />
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="appointmentEmail" className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address *
                </label>
                <input
                  id="appointmentEmail"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className={getInputClassName('email')}
                  placeholder="Enter your email address"
                  autoComplete="email"
                />
                {errors.email && (
                  <p className="text-red-500 text-sm mt-1 flex items-center">
                    <AlertCircle className="w-4 h-4 mr-1" />
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Appointment Details */}
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="appointmentDate" className="block text-sm font-medium text-gray-700 mb-2">
                    Preferred Date *
                  </label>
                  <input
                    id="appointmentDate"
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleInputChange}
                    className={getInputClassName('date')}
                  />
                  {errors.date && (
                    <p className="text-red-500 text-sm mt-1 flex items-center">
                      <AlertCircle className="w-4 h-4 mr-1" />
                      {errors.date}
                    </p>
                  )}
                </div>
                <div>
                  <label htmlFor="appointmentTime" className="block text-sm font-medium text-gray-700 mb-2">
                    Preferred Time *
                  </label>
                  <select
                    id="appointmentTime"
                    name="time"
                    value={formData.time}
                    onChange={handleInputChange}
                    className={getInputClassName('time')}
                  >
                    <option value="">Select time</option>
                    {timeSlots.map((time) => (
                      <option key={time} value={time}>{time}</option>
                    ))}
                  </select>
                  {errors.time && (
                    <p className="text-red-500 text-sm mt-1 flex items-center">
                      <AlertCircle className="w-4 h-4 mr-1" />
                      {errors.time}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="appointmentDepartment" className="block text-sm font-medium text-gray-700 mb-2">
                  Department *
                </label>
                <select
                  id="appointmentDepartment"
                  name="department"
                  value={formData.department}
                  onChange={handleInputChange}
                  className={getInputClassName('department')}
                >
                  <option value="">Select department</option>
                  {departments.map((dept) => (
                    <option key={dept} value={dept}>{dept}</option>
                  ))}
                </select>
                {errors.department && (
                  <p className="text-red-500 text-sm mt-1 flex items-center">
                    <AlertCircle className="w-4 h-4 mr-1" />
                    {errors.department}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="appointmentReason" className="block text-sm font-medium text-gray-700 mb-2">
                  Reason for Visit
                </label>
                <textarea
                  id="appointmentReason"
                  name="reason"
                  value={formData.reason}
                  onChange={handleInputChange}
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-hospital-green-500 focus:border-transparent transition-colors duration-200"
                  placeholder="Briefly describe your symptoms or reason for visit"
                  autoComplete="off"
                />
              </div>

              <div>
                <label htmlFor="appointmentInsurance" className="block text-sm font-medium text-gray-700 mb-2">
                  Insurance Information
                </label>
                <input
                  id="appointmentInsurance"
                  type="text"
                  name="insurance"
                  value={formData.insurance}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-hospital-green-500 focus:border-transparent transition-colors duration-200"
                  placeholder="Insurance provider and policy number (optional)"
                  autoComplete="off"
                />
              </div>

              <div className="flex items-center space-x-3 p-4 bg-red-50 rounded-lg border border-red-200">
                <input
                  id="emergencyAppointment"
                  type="checkbox"
                  name="emergency"
                  checked={formData.emergency}
                  onChange={handleInputChange}
                  className="w-4 h-4 text-red-600 focus:ring-red-500 border-gray-300 rounded"
                />
                <label htmlFor="emergencyAppointment" className="text-sm text-red-700 font-medium">
                  This is an emergency appointment
                </label>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-hospital-green-500 hover:bg-hospital-green-600 disabled:bg-gray-400 text-white py-4 rounded-lg font-semibold text-lg transition-all duration-200 flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl transform hover:scale-105 disabled:transform-none"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Booking Appointment...</span>
                  </>
                ) : (
                  <>
                    <Calendar className="w-5 h-5" />
                    <span>Book Appointment</span>
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Information Panel */}
          <div className="space-y-8">
            <div className="bg-hospital-green-50 rounded-2xl p-8 border border-hospital-green-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Why Choose Edinam Hospital?</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-hospital-green-500 rounded-full flex items-center justify-center mt-1">
                    <CheckCircle className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Expert Medical Team</h4>
                    <p className="text-gray-600 text-sm">Board-certified specialists with years of experience</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-hospital-green-500 rounded-full flex items-center justify-center mt-1">
                    <CheckCircle className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">State-of-the-Art Facilities</h4>
                    <p className="text-gray-600 text-sm">Modern equipment and advanced medical technology</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-hospital-green-500 rounded-full flex items-center justify-center mt-1">
                    <CheckCircle className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Patient-Centered Care</h4>
                    <p className="text-gray-600 text-sm">Personalized treatment plans and compassionate care</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-hospital-green-500 rounded-full flex items-center justify-center mt-1">
                    <CheckCircle className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">24/7 Emergency Care</h4>
                    <p className="text-gray-600 text-sm">Round-the-clock emergency services available</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-2xl p-8 border border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Contact Information</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-hospital-green-600" />
                  <span className="text-gray-700">+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="w-5 h-5 text-hospital-green-600" />
                  <span className="text-gray-700">appointments@edinhospital.com</span>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="w-5 h-5 text-hospital-green-600" />
                  <span className="text-gray-700">123 Hospital Drive, Medical City</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Clock className="w-5 h-5 text-hospital-green-600" />
                  <span className="text-gray-700">Mon-Fri: 8AM-6PM, Sat: 9AM-2PM</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
} 