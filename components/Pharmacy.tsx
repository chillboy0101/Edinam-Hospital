'use client'

import { useState, useEffect } from 'react'
import { Search, ShoppingCart, Heart, Star, Plus, Minus, Truck, Shield, Clock, User, Mail, Phone, MapPin, CreditCard, FileText, CheckCircle, X } from 'lucide-react'
import toast from 'react-hot-toast'

interface Medication {
  id: number
  name: string
  category: string
  price: number
  description: string
  prescription: boolean
  inStock: boolean
  rating: number
  image: string
}

interface CustomerDetails {
  firstName: string
  lastName: string
  email: string
  phone: string
  address: string
  city: string
  state: string
  zipCode: string
  dateOfBirth: string
  insuranceProvider: string
  insuranceNumber: string
  hasPrescription: boolean
  prescriptionNotes: string
  deliveryMethod: 'pickup' | 'delivery'
  paymentMethod: 'card' | 'insurance' | 'cash'
}

export default function Pharmacy() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [cart, setCart] = useState<{ [key: number]: number }>({})
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false)
  const [checkoutStep, setCheckoutStep] = useState<'details' | 'review' | 'confirmation'>('details')
  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({})
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [customerDetails, setCustomerDetails] = useState<CustomerDetails>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    dateOfBirth: '',
    insuranceProvider: '',
    insuranceNumber: '',
    hasPrescription: false,
    prescriptionNotes: '',
    deliveryMethod: 'pickup',
    paymentMethod: 'card'
  })

  // Lock body scroll when modal is open
  useEffect(() => {
    let savedScrollY = 0

    if (isCheckoutOpen) {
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
  }, [isCheckoutOpen])

  // Close modal with Escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isCheckoutOpen) {
        setIsCheckoutOpen(false)
      }
    }

    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [isCheckoutOpen])

  const categories = [
    'all',
    'pain-relief',
    'vitamins',
    'antibiotics',
    'diabetes',
    'heart-health',
    'mental-health',
    'first-aid'
  ]

  const medications: Medication[] = [
    {
      id: 1,
      name: "Acetaminophen 500mg",
      category: "pain-relief",
      price: 8.99,
      description: "Effective pain relief for headaches and minor aches",
      prescription: false,
      inStock: true,
      rating: 4.5,
      image: "💊"
    },
    {
      id: 2,
      name: "Vitamin D3 1000IU",
      category: "vitamins",
      price: 12.99,
      description: "Essential vitamin for bone health and immune support",
      prescription: false,
      inStock: true,
      rating: 4.8,
      image: "💊"
    },
    {
      id: 3,
      name: "Metformin 500mg",
      category: "diabetes",
      price: 15.99,
      description: "Prescription medication for diabetes management",
      prescription: true,
      inStock: true,
      rating: 4.2,
      image: "💊"
    },
    {
      id: 4,
      name: "Aspirin 81mg",
      category: "heart-health",
      price: 6.99,
      description: "Low-dose aspirin for heart health maintenance",
      prescription: false,
      inStock: true,
      rating: 4.6,
      image: "💊"
    },
    {
      id: 5,
      name: "Band-Aid Assorted",
      category: "first-aid",
      price: 4.99,
      description: "Sterile adhesive bandages in various sizes",
      prescription: false,
      inStock: true,
      rating: 4.7,
      image: "🩹"
    },
    {
      id: 6,
      name: "Sertraline 50mg",
      category: "mental-health",
      price: 22.99,
      description: "Prescription antidepressant medication",
      prescription: true,
      inStock: true,
      rating: 4.3,
      image: "💊"
    }
  ]

  const filteredMedications = medications.filter(med => {
    const matchesSearch = med.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         med.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || med.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const addToCart = (medicationId: number) => {
    setCart(prev => ({
      ...prev,
      [medicationId]: (prev[medicationId] || 0) + 1
    }))
    toast.success('Added to cart!')
  }

  const removeFromCart = (medicationId: number) => {
    setCart(prev => {
      const newCart = { ...prev }
      if (newCart[medicationId] > 1) {
        newCart[medicationId] -= 1
      } else {
        delete newCart[medicationId]
      }
      return newCart
    })
  }

  const getCartTotal = () => {
    return Object.entries(cart).reduce((total, [id, quantity]) => {
      const medication = medications.find(m => m.id === parseInt(id))
      return total + (medication?.price || 0) * quantity
    }, 0)
  }

  const getCartItemCount = () => {
    return Object.values(cart).reduce((total, quantity) => total + quantity, 0)
  }

  const handleCheckout = () => {
    toast.success('Order placed successfully! We will contact you for pickup or delivery.')
    setCart({})
    setIsCheckoutOpen(false)
    setCheckoutStep('details')
    setCustomerDetails({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      address: '',
      city: '',
      state: '',
      zipCode: '',
      dateOfBirth: '',
      insuranceProvider: '',
      insuranceNumber: '',
      hasPrescription: false,
      prescriptionNotes: '',
      deliveryMethod: 'pickup',
      paymentMethod: 'card'
    })
  }

  const handleInputChange = (field: keyof CustomerDetails, value: string | boolean) => {
    setCustomerDetails(prev => ({
      ...prev,
      [field]: value
    }))
    
    // Clear error when user starts typing
    if (formErrors[field]) {
      setFormErrors(prev => ({
        ...prev,
        [field]: ''
      }))
    }
  }

  const validateForm = () => {
    const errors: { [key: string]: string } = {}

    // Required fields validation
    if (!customerDetails.firstName.trim()) {
      errors.firstName = 'First name is required'
    } else if (customerDetails.firstName.trim().length < 2) {
      errors.firstName = 'First name must be at least 2 characters'
    }

    if (!customerDetails.lastName.trim()) {
      errors.lastName = 'Last name is required'
    } else if (customerDetails.lastName.trim().length < 2) {
      errors.lastName = 'Last name must be at least 2 characters'
    }

    if (!customerDetails.email.trim()) {
      errors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerDetails.email)) {
      errors.email = 'Please enter a valid email address'
    }

    if (!customerDetails.phone.trim()) {
      errors.phone = 'Phone number is required'
    } else if (!/^[\+]?[1-9][\d]{0,15}$/.test(customerDetails.phone.replace(/[\s\-\(\)]/g, ''))) {
      errors.phone = 'Please enter a valid phone number'
    }

    // Address validation (required if delivery is selected)
    if (customerDetails.deliveryMethod === 'delivery') {
      if (!customerDetails.address.trim()) {
        errors.address = 'Address is required for delivery'
      }
      if (!customerDetails.city.trim()) {
        errors.city = 'City is required for delivery'
      }
      if (!customerDetails.state.trim()) {
        errors.state = 'State is required for delivery'
      }
      if (!customerDetails.zipCode.trim()) {
        errors.zipCode = 'ZIP code is required for delivery'
      } else if (!/^\d{5}(-\d{4})?$/.test(customerDetails.zipCode)) {
        errors.zipCode = 'Please enter a valid ZIP code'
      }
    }

    // Insurance validation (if insurance payment is selected)
    if (customerDetails.paymentMethod === 'insurance') {
      if (!customerDetails.insuranceProvider.trim()) {
        errors.insuranceProvider = 'Insurance provider is required'
      }
      if (!customerDetails.insuranceNumber.trim()) {
        errors.insuranceNumber = 'Insurance number is required'
      }
    }

    // Date of birth validation
    if (customerDetails.dateOfBirth) {
      const today = new Date()
      const birthDate = new Date(customerDetails.dateOfBirth)
      let age = today.getFullYear() - birthDate.getFullYear()
      const monthDiff = today.getMonth() - birthDate.getMonth()
      
      if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        age--
      }
      
      if (age < 0) {
        errors.dateOfBirth = 'Date of birth cannot be in the future'
      } else if (age > 120) {
        errors.dateOfBirth = 'Please enter a valid date of birth'
      }
    }

    return Object.keys(errors).length === 0
  }

  const getFormErrors = () => {
    const errors: { [key: string]: string } = {}

    // Required fields validation
    if (!customerDetails.firstName.trim()) {
      errors.firstName = 'First name is required'
    } else if (customerDetails.firstName.trim().length < 2) {
      errors.firstName = 'First name must be at least 2 characters'
    }

    if (!customerDetails.lastName.trim()) {
      errors.lastName = 'Last name is required'
    } else if (customerDetails.lastName.trim().length < 2) {
      errors.lastName = 'Last name must be at least 2 characters'
    }

    if (!customerDetails.email.trim()) {
      errors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerDetails.email)) {
      errors.email = 'Please enter a valid email address'
    }

    if (!customerDetails.phone.trim()) {
      errors.phone = 'Phone number is required'
    } else if (!/^[\+]?[1-9][\d]{0,15}$/.test(customerDetails.phone.replace(/[\s\-\(\)]/g, ''))) {
      errors.phone = 'Please enter a valid phone number'
    }

    // Address validation (required if delivery is selected)
    if (customerDetails.deliveryMethod === 'delivery') {
      if (!customerDetails.address.trim()) {
        errors.address = 'Address is required for delivery'
      }
      if (!customerDetails.city.trim()) {
        errors.city = 'City is required for delivery'
      }
      if (!customerDetails.state.trim()) {
        errors.state = 'State is required for delivery'
      }
      if (!customerDetails.zipCode.trim()) {
        errors.zipCode = 'ZIP code is required for delivery'
      } else if (!/^\d{5}(-\d{4})?$/.test(customerDetails.zipCode)) {
        errors.zipCode = 'Please enter a valid ZIP code'
      }
    }

    // Insurance validation (if insurance payment is selected)
    if (customerDetails.paymentMethod === 'insurance') {
      if (!customerDetails.insuranceProvider.trim()) {
        errors.insuranceProvider = 'Insurance provider is required'
      }
      if (!customerDetails.insuranceNumber.trim()) {
        errors.insuranceNumber = 'Insurance number is required'
      }
    }

    // Date of birth validation
    if (customerDetails.dateOfBirth) {
      const today = new Date()
      const birthDate = new Date(customerDetails.dateOfBirth)
      let age = today.getFullYear() - birthDate.getFullYear()
      const monthDiff = today.getMonth() - birthDate.getMonth()
      
      if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        age--
      }
      
      if (age < 0) {
        errors.dateOfBirth = 'Date of birth cannot be in the future'
      } else if (age > 120) {
        errors.dateOfBirth = 'Please enter a valid date of birth'
      }
    }

    return errors
  }

  const getDeliveryFee = () => {
    return customerDetails.deliveryMethod === 'delivery' ? 5.99 : 0
  }

  const getTotalWithFees = () => {
    return getCartTotal() + getDeliveryFee()
  }

  const closeCheckout = () => {
    setIsCheckoutOpen(false)
  }

  // Close modal when clicking outside
  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      closeCheckout()
    }
  }

  return (
    <section id="pharmacy" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Hospital Pharmacy
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-6">
            Order your prescription and over-the-counter medications online. 
            Fast pickup or delivery available.
          </p>
          
          {/* Cart Status */}
          <div className="flex items-center justify-center space-x-4">
            <div className="flex items-center space-x-2 bg-white px-4 py-2 rounded-lg shadow-md">
              <ShoppingCart className="w-5 h-5 text-hospital-green-600" />
              <span className="font-semibold text-gray-900">{getCartItemCount()} items</span>
              <span className="text-hospital-green-600 font-bold">${getCartTotal().toFixed(2)}</span>
            </div>
            {getCartItemCount() > 0 && (
              <button
                onClick={() => setIsCartOpen(true)}
                className="bg-hospital-green-500 hover:bg-hospital-green-600 text-white px-4 py-2 rounded-lg font-semibold transition-colors duration-200 flex items-center space-x-2"
              >
                <ShoppingCart className="w-4 h-4" />
                <span>View Cart</span>
              </button>
            )}
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Filters and Search */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-6 shadow-lg sticky top-24">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Search & Filter</h3>
              
              {/* Search */}
              <div className="mb-6">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    id="medicationSearch"
                    name="medicationSearch"
                    type="text"
                    placeholder="Search medications..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-hospital-green-500 focus:border-transparent"
                    autoComplete="off"
                  />
                </div>
              </div>

              {/* Categories */}
              <div className="mb-6">
                <h4 className="font-semibold text-gray-900 mb-3">Categories</h4>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`w-full text-left px-3 py-2 rounded-lg transition-colors duration-200 ${
                        selectedCategory === category
                          ? 'bg-hospital-green-500 text-white'
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      {category.charAt(0).toUpperCase() + category.slice(1).replace('-', ' ')}
                    </button>
                  ))}
                </div>
              </div>

              {/* Cart Summary */}
              <div className="border-t pt-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold text-gray-900">Cart ({getCartItemCount()})</span>
                  <span className="text-lg font-bold text-hospital-green-600">
                    ${getCartTotal().toFixed(2)}
                  </span>
                </div>
                <div className="space-y-2">
                  <button
                    onClick={() => setIsCartOpen(true)}
                    disabled={getCartItemCount() === 0}
                    className="w-full bg-gray-100 hover:bg-gray-200 disabled:bg-gray-100 text-gray-700 py-2 rounded-lg font-semibold transition-colors duration-200 flex items-center justify-center space-x-2"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    <span>View Cart</span>
                  </button>
                <button
                  onClick={() => setIsCheckoutOpen(true)}
                  disabled={getCartItemCount() === 0}
                  className="w-full bg-hospital-green-500 hover:bg-hospital-green-600 disabled:bg-gray-300 text-white py-2 rounded-lg font-semibold transition-colors duration-200"
                >
                  Checkout
                </button>
                </div>
              </div>
            </div>
          </div>

          {/* Product Grid */}
          <div className="lg:col-span-3">
            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredMedications.map((medication) => (
                <div key={medication.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-3xl">{medication.image}</span>
                      {medication.prescription && (
                        <span className="bg-red-100 text-red-700 px-2 py-1 rounded-full text-xs font-medium">
                          Prescription
                        </span>
                      )}
                    </div>
                    
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      {medication.name}
                    </h3>
                    
                    <p className="text-gray-600 text-sm mb-3">
                      {medication.description}
                    </p>
                    
                    <div className="flex items-center mb-3">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < Math.floor(medication.rating)
                                ? 'text-yellow-400 fill-current'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-sm text-gray-600 ml-2">
                        {medication.rating}
                      </span>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-xl font-bold text-gray-900">
                        ${medication.price}
                      </span>
                      
                      <div className="flex items-center space-x-2">
                        {cart[medication.id] ? (
                          <>
                            <button
                              onClick={() => removeFromCart(medication.id)}
                              className="w-8 h-8 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center transition-colors duration-200"
                            >
                              <Minus className="w-4 h-4" />
                            </button>
                            <span className="w-8 text-center font-semibold">
                              {cart[medication.id]}
                            </span>
                            <button
                              onClick={() => addToCart(medication.id)}
                              className="w-8 h-8 bg-hospital-green-100 hover:bg-hospital-green-200 rounded-full flex items-center justify-center transition-colors duration-200"
                            >
                              <Plus className="w-4 h-4 text-hospital-green-600" />
                            </button>
                          </>
                        ) : (
                          <button
                            onClick={() => addToCart(medication.id)}
                            className="bg-hospital-green-500 hover:bg-hospital-green-600 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200 flex items-center space-x-2"
                          >
                            <ShoppingCart className="w-4 h-4" />
                            <span>Add</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8 mt-16">
          <div className="bg-white rounded-2xl p-6 shadow-lg text-center">
            <div className="w-12 h-12 bg-hospital-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Truck className="w-6 h-6 text-hospital-green-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Fast Delivery</h3>
            <p className="text-gray-600">Same-day delivery available for local orders</p>
          </div>
          
          <div className="bg-white rounded-2xl p-6 shadow-lg text-center">
            <div className="w-12 h-12 bg-hospital-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="w-6 h-6 text-hospital-green-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Secure & Safe</h3>
            <p className="text-gray-600">All medications are FDA approved and properly stored</p>
          </div>
          
          <div className="bg-white rounded-2xl p-6 shadow-lg text-center">
            <div className="w-12 h-12 bg-hospital-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Clock className="w-6 h-6 text-hospital-green-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">24/7 Service</h3>
            <p className="text-gray-600">Emergency prescriptions available round the clock</p>
          </div>
        </div>

        {/* Cart View Modal */}
        {isCartOpen && (
          <div 
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                setIsCartOpen(false)
              }
            }}
          >
            <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[80vh] overflow-y-auto">
              {/* Modal Header */}
              <div className="sticky top-0 bg-white border-b border-gray-200 p-6 rounded-t-2xl">
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-bold text-gray-900">Shopping Cart</h3>
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="text-gray-400 hover:text-gray-600 transition-colors duration-200"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>
              </div>

              {/* Cart Content */}
              <div className="p-6">
                {getCartItemCount() === 0 ? (
                  <div className="text-center py-8">
                    <div className="text-6xl mb-4">🛒</div>
                    <h4 className="text-xl font-semibold text-gray-900 mb-2">Your cart is empty</h4>
                    <p className="text-gray-600 mb-6">Add some medications to get started!</p>
                    <button
                      onClick={() => setIsCartOpen(false)}
                      className="bg-hospital-green-500 hover:bg-hospital-green-600 text-white px-6 py-2 rounded-lg font-semibold transition-colors duration-200"
                    >
                      Continue Shopping
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {/* Cart Items */}
                    {Object.entries(cart).map(([id, quantity]) => {
                      const medication = medications.find(m => m.id === parseInt(id))
                      if (!medication) return null
                      
                      return (
                        <div key={id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                          <div className="flex items-center space-x-4">
                            <div className="text-3xl">{medication.image}</div>
                            <div>
                              <h5 className="font-semibold text-gray-900">{medication.name}</h5>
                              <p className="text-sm text-gray-600">${medication.price} each</p>
                              {medication.prescription && (
                                <span className="inline-block bg-red-100 text-red-700 px-2 py-1 rounded-full text-xs font-medium mt-1">
                                  Prescription Required
                                </span>
                              )}
                            </div>
                          </div>
                          
                          <div className="flex items-center space-x-3">
                            <div className="flex items-center space-x-2">
                              <button
                                onClick={() => removeFromCart(medication.id)}
                                className="w-8 h-8 bg-gray-200 hover:bg-gray-300 rounded-full flex items-center justify-center transition-colors duration-200"
                              >
                                <Minus className="w-4 h-4" />
                              </button>
                              <span className="w-8 text-center font-semibold">
                                {quantity}
                              </span>
                              <button
                                onClick={() => addToCart(medication.id)}
                                className="w-8 h-8 bg-hospital-green-100 hover:bg-hospital-green-200 rounded-full flex items-center justify-center transition-colors duration-200"
                              >
                                <Plus className="w-4 h-4 text-hospital-green-600" />
                              </button>
                            </div>
                            <div className="text-right">
                              <p className="font-semibold text-gray-900">
                                ${(medication.price * quantity).toFixed(2)}
                              </p>
                            </div>
                          </div>
                        </div>
                      )
                    })}
                    
                    {/* Cart Summary */}
                    <div className="border-t pt-4 space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Subtotal:</span>
                        <span className="font-semibold">${getCartTotal().toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Items:</span>
                        <span className="font-semibold">{getCartItemCount()}</span>
                      </div>
                      <div className="border-t pt-3 flex justify-between items-center font-bold text-lg">
                        <span>Total:</span>
                        <span className="text-hospital-green-600">${getCartTotal().toFixed(2)}</span>
                      </div>
                    </div>
                    
                    {/* Action Buttons */}
                    <div className="flex space-x-3 pt-4">
                      <button
                        onClick={() => setIsCartOpen(false)}
                        className="flex-1 border-2 border-gray-300 text-gray-700 py-3 rounded-lg font-semibold transition-colors duration-200"
                      >
                        Continue Shopping
                      </button>
                      <button
                        onClick={() => {
                          setIsCartOpen(false)
                          setIsCheckoutOpen(true)
                        }}
                        className="flex-1 bg-hospital-green-500 hover:bg-hospital-green-600 text-white py-3 rounded-lg font-semibold transition-colors duration-200"
                      >
                        Proceed to Checkout
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Enhanced Checkout Modal */}
        {isCheckoutOpen && (
          <div 
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
            onClick={handleBackdropClick}
          >
            <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              {/* Modal Header */}
              <div className="sticky top-0 bg-white border-b border-gray-200 p-6 rounded-t-2xl">
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-bold text-gray-900">Checkout</h3>
                  <button
                    onClick={closeCheckout}
                    className="text-gray-400 hover:text-gray-600 transition-colors duration-200"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>
                
                {/* Progress Steps */}
                <div className="flex items-center justify-center mt-6">
                  <div className="flex items-center space-x-4">
                    <div className={`flex items-center ${checkoutStep === 'details' ? 'text-hospital-green-600' : 'text-gray-400'}`}>
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${
                        checkoutStep === 'details' ? 'border-hospital-green-600 bg-hospital-green-600 text-white' : 'border-gray-300'
                      }`}>
                        1
                      </div>
                      <span className="ml-2 font-medium">Details</span>
                    </div>
                    <div className="w-8 h-1 bg-gray-300"></div>
                    <div className={`flex items-center ${checkoutStep === 'review' ? 'text-hospital-green-600' : 'text-gray-400'}`}>
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${
                        checkoutStep === 'review' ? 'border-hospital-green-600 bg-hospital-green-600 text-white' : 'border-gray-300'
                      }`}>
                        2
                      </div>
                      <span className="ml-2 font-medium">Review</span>
                    </div>
                    <div className="w-8 h-1 bg-gray-300"></div>
                    <div className={`flex items-center ${checkoutStep === 'confirmation' ? 'text-hospital-green-600' : 'text-gray-400'}`}>
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${
                        checkoutStep === 'confirmation' ? 'border-hospital-green-600 bg-hospital-green-600 text-white' : 'border-gray-300'
                      }`}>
                        3
                      </div>
                      <span className="ml-2 font-medium">Confirm</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Modal Content */}
              <div className="p-6">
                {checkoutStep === 'details' && (
                  <div className="space-y-6">
                    <h4 className="text-xl font-bold text-gray-900 mb-4">Personal Information</h4>
                    
                    {/* Personal Details */}
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">First Name *</label>
                        <input
                          id="firstName"
                          name="firstName"
                          type="text"
                          value={customerDetails.firstName}
                          onChange={(e) => handleInputChange('firstName', e.target.value)}
                          className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-hospital-green-500 focus:border-transparent ${
                            formErrors.firstName ? 'border-red-500' : 'border-gray-300'
                          }`}
                          placeholder="Enter first name"
                          autoComplete="given-name"
                        />
                        {formErrors.firstName && (
                          <p className="text-red-500 text-sm mt-1">{formErrors.firstName}</p>
                        )}
                      </div>
                      <div>
                        <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">Last Name *</label>
                        <input
                          id="lastName"
                          name="lastName"
                          type="text"
                          value={customerDetails.lastName}
                          onChange={(e) => handleInputChange('lastName', e.target.value)}
                          className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-hospital-green-500 focus:border-transparent ${
                            formErrors.lastName ? 'border-red-500' : 'border-gray-300'
                          }`}
                          placeholder="Enter last name"
                          autoComplete="family-name"
                        />
                        {formErrors.lastName && (
                          <p className="text-red-500 text-sm mt-1">{formErrors.lastName}</p>
                        )}
                      </div>
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          value={customerDetails.email}
                          onChange={(e) => handleInputChange('email', e.target.value)}
                          className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-hospital-green-500 focus:border-transparent ${
                            formErrors.email ? 'border-red-500' : 'border-gray-300'
                          }`}
                          placeholder="Enter email address"
                          autoComplete="email"
                        />
                        {formErrors.email && (
                          <p className="text-red-500 text-sm mt-1">{formErrors.email}</p>
                        )}
                      </div>
                      <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">Phone *</label>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={customerDetails.phone}
                          onChange={(e) => handleInputChange('phone', e.target.value)}
                          className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-hospital-green-500 focus:border-transparent ${
                            formErrors.phone ? 'border-red-500' : 'border-gray-300'
                          }`}
                          placeholder="Enter phone number"
                          autoComplete="tel"
                        />
                        {formErrors.phone && (
                          <p className="text-red-500 text-sm mt-1">{formErrors.phone}</p>
                        )}
                      </div>
                      <div>
                        <label htmlFor="dateOfBirth" className="block text-sm font-medium text-gray-700 mb-2">Date of Birth</label>
                        <input
                          id="dateOfBirth"
                          name="dateOfBirth"
                          type="date"
                          value={customerDetails.dateOfBirth}
                          onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-hospital-green-500 focus:border-transparent"
                          autoComplete="bday"
                        />
                      </div>
                    </div>

                    {/* Address */}
                    <div>
                      <h5 className="text-lg font-semibold text-gray-900 mb-3">Address</h5>
                      <div className="space-y-4">
                        <div>
                          <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-2">Street Address</label>
                          <input
                            id="address"
                            name="address"
                            type="text"
                            value={customerDetails.address}
                            onChange={(e) => handleInputChange('address', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-hospital-green-500 focus:border-transparent"
                            placeholder="Enter street address"
                            autoComplete="street-address"
                          />
                        </div>
                        <div className="grid md:grid-cols-3 gap-4">
                          <div>
                            <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-2">City</label>
                            <input
                              id="city"
                              name="city"
                              type="text"
                              value={customerDetails.city}
                              onChange={(e) => handleInputChange('city', e.target.value)}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-hospital-green-500 focus:border-transparent"
                              placeholder="City"
                              autoComplete="address-level2"
                            />
                          </div>
                          <div>
                                                          <label htmlFor="state" className="block text-sm font-medium text-gray-700 mb-2">State</label>
                            <input
                              id="state"
                              name="state"
                              type="text"
                              value={customerDetails.state}
                              onChange={(e) => handleInputChange('state', e.target.value)}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-hospital-green-500 focus:border-transparent"
                              placeholder="State"
                              autoComplete="address-level1"
                            />
                          </div>
                          <div>
                                                          <label htmlFor="zipCode" className="block text-sm font-medium text-gray-700 mb-2">ZIP Code</label>
                            <input
                              id="zipCode"
                              name="zipCode"
                              type="text"
                              value={customerDetails.zipCode}
                              onChange={(e) => handleInputChange('zipCode', e.target.value)}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-hospital-green-500 focus:border-transparent"
                              placeholder="ZIP Code"
                              autoComplete="postal-code"
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Insurance Information */}
                    <div>
                      <h5 className="text-lg font-semibold text-gray-900 mb-3">Insurance Information</h5>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                                                      <label htmlFor="insuranceProvider" className="block text-sm font-medium text-gray-700 mb-2">Insurance Provider</label>
                          <input
                            id="insuranceProvider"
                            name="insuranceProvider"
                            type="text"
                            value={customerDetails.insuranceProvider}
                            onChange={(e) => handleInputChange('insuranceProvider', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-hospital-green-500 focus:border-transparent"
                            placeholder="Insurance provider name"
                            autoComplete="organization"
                          />
                        </div>
                        <div>
                                                      <label htmlFor="insuranceNumber" className="block text-sm font-medium text-gray-700 mb-2">Insurance Number</label>
                          <input
                            id="insuranceNumber"
                            name="insuranceNumber"
                            type="text"
                            value={customerDetails.insuranceNumber}
                            onChange={(e) => handleInputChange('insuranceNumber', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-hospital-green-500 focus:border-transparent"
                            placeholder="Insurance policy number"
                            autoComplete="off"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Prescription Information */}
                    <div>
                      <h5 className="text-lg font-semibold text-gray-900 mb-3">Prescription Information</h5>
                      <div className="space-y-4">
                        <div className="flex items-center">
                          <input
                            id="hasPrescription"
                            name="hasPrescription"
                            type="checkbox"
                            checked={customerDetails.hasPrescription}
                            onChange={(e) => handleInputChange('hasPrescription', e.target.checked)}
                            className="w-4 h-4 text-hospital-green-600 focus:ring-hospital-green-500 border-gray-300 rounded"
                          />
                          <label htmlFor="hasPrescription" className="ml-2 text-sm text-gray-700">
                            I have a prescription for this order
                          </label>
                        </div>
                        {customerDetails.hasPrescription && (
                          <div>
                            <label htmlFor="prescriptionNotes" className="block text-sm font-medium text-gray-700 mb-2">Prescription Notes</label>
                            <textarea
                              id="prescriptionNotes"
                              name="prescriptionNotes"
                              value={customerDetails.prescriptionNotes}
                              onChange={(e) => handleInputChange('prescriptionNotes', e.target.value)}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-hospital-green-500 focus:border-transparent"
                              rows={3}
                              placeholder="Please provide prescription details, doctor information, or upload prescription"
                              autoComplete="off"
                            />
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Delivery and Payment Options */}
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h5 className="text-lg font-semibold text-gray-900 mb-3">Delivery Method</h5>
                        <div className="space-y-3">
                          <label className="flex items-center">
                            <input
                              id="deliveryPickup"
                              name="deliveryMethod"
                              type="radio"
                              value="pickup"
                              checked={customerDetails.deliveryMethod === 'pickup'}
                              onChange={(e) => handleInputChange('deliveryMethod', e.target.value as 'pickup' | 'delivery')}
                              className="w-4 h-4 text-hospital-green-600 focus:ring-hospital-green-500 border-gray-300"
                            />
                            <span className="ml-2 text-sm text-gray-700">Pickup at Hospital</span>
                          </label>
                          <label className="flex items-center">
                            <input
                              id="deliveryHome"
                              name="deliveryMethod"
                              type="radio"
                              value="delivery"
                              checked={customerDetails.deliveryMethod === 'delivery'}
                              onChange={(e) => handleInputChange('deliveryMethod', e.target.value as 'pickup' | 'delivery')}
                              className="w-4 h-4 text-hospital-green-600 focus:ring-hospital-green-500 border-gray-300"
                            />
                            <span className="ml-2 text-sm text-gray-700">Home Delivery (+$5.99)</span>
                          </label>
                        </div>
                      </div>

                      <div>
                        <h5 className="text-lg font-semibold text-gray-900 mb-3">Payment Method</h5>
                        <div className="space-y-3">
                          <label className="flex items-center">
                            <input
                              id="paymentCard"
                              name="paymentMethod"
                              type="radio"
                              value="card"
                              checked={customerDetails.paymentMethod === 'card'}
                              onChange={(e) => handleInputChange('paymentMethod', e.target.value as 'card' | 'insurance' | 'cash')}
                              className="w-4 h-4 text-hospital-green-600 focus:ring-hospital-green-500 border-gray-300"
                            />
                            <span className="ml-2 text-sm text-gray-700">Credit/Debit Card</span>
                          </label>
                          <label className="flex items-center">
                            <input
                              id="paymentInsurance"
                              name="paymentMethod"
                              type="radio"
                              value="insurance"
                              checked={customerDetails.paymentMethod === 'insurance'}
                              onChange={(e) => handleInputChange('paymentMethod', e.target.value as 'card' | 'insurance' | 'cash')}
                              className="w-4 h-4 text-hospital-green-600 focus:ring-hospital-green-500 border-gray-300"
                            />
                            <span className="ml-2 text-sm text-gray-700">Insurance</span>
                          </label>
                          <label className="flex items-center">
                            <input
                              id="paymentCash"
                              name="paymentMethod"
                              type="radio"
                              value="cash"
                              checked={customerDetails.paymentMethod === 'cash'}
                              onChange={(e) => handleInputChange('paymentMethod', e.target.value as 'card' | 'insurance' | 'cash')}
                              className="w-4 h-4 text-hospital-green-600 focus:ring-hospital-green-500 border-gray-300"
                            />
                            <span className="ml-2 text-sm text-gray-700">Cash on Pickup</span>
                          </label>
                        </div>
                      </div>
                    </div>

                    {/* Navigation Buttons */}
                    <div className="flex justify-between pt-6 border-t border-gray-200">
                      <button
                        onClick={closeCheckout}
                        className="px-6 py-2 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold transition-colors duration-200"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={() => {
                          const errors = getFormErrors()
                          setFormErrors(errors)
                          if (Object.keys(errors).length === 0) {
                            setCheckoutStep('review')
                          }
                        }}
                        disabled={!customerDetails.firstName || !customerDetails.lastName || !customerDetails.email || !customerDetails.phone}
                        className="px-6 py-2 bg-hospital-green-500 hover:bg-hospital-green-600 disabled:bg-gray-300 text-white rounded-lg font-semibold transition-colors duration-200"
                      >
                        Continue to Review
                      </button>
                    </div>
                  </div>
                )}

                {checkoutStep === 'review' && (
                  <div className="space-y-6">
                    <h4 className="text-xl font-bold text-gray-900 mb-4">Review Order</h4>
                    
                    {/* Order Summary */}
                    <div className="bg-gray-50 rounded-lg p-4">
                      <h5 className="font-semibold text-gray-900 mb-3">Order Items</h5>
                      <div className="space-y-2">
                {Object.entries(cart).map(([id, quantity]) => {
                  const medication = medications.find(m => m.id === parseInt(id))
                  if (!medication) return null
                  
                  return (
                    <div key={id} className="flex justify-between items-center">
                      <div>
                                <p className="font-medium">{medication.name}</p>
                        <p className="text-sm text-gray-600">Qty: {quantity}</p>
                      </div>
                      <p className="font-semibold">
                        ${(medication.price * quantity).toFixed(2)}
                      </p>
                    </div>
                  )
                })}
                      </div>
                    </div>

                    {/* Customer Details Summary */}
                    <div className="bg-gray-50 rounded-lg p-4">
                      <h5 className="font-semibold text-gray-900 mb-3">Customer Information</h5>
                      <div className="grid md:grid-cols-2 gap-4 text-sm">
                        <div>
                          <p><span className="font-medium">Name:</span> {customerDetails.firstName} {customerDetails.lastName}</p>
                          <p><span className="font-medium">Email:</span> {customerDetails.email}</p>
                          <p><span className="font-medium">Phone:</span> {customerDetails.phone}</p>
                        </div>
                        <div>
                          <p><span className="font-medium">Delivery:</span> {customerDetails.deliveryMethod === 'delivery' ? 'Home Delivery' : 'Hospital Pickup'}</p>
                          <p><span className="font-medium">Payment:</span> {customerDetails.paymentMethod === 'card' ? 'Credit/Debit Card' : customerDetails.paymentMethod === 'insurance' ? 'Insurance' : 'Cash'}</p>
                          {customerDetails.hasPrescription && (
                            <p><span className="font-medium">Prescription:</span> Yes</p>
                          )}
                  </div>
                </div>
              </div>
              
                    {/* Cost Breakdown */}
                    <div className="bg-gray-50 rounded-lg p-4">
                      <h5 className="font-semibold text-gray-900 mb-3">Cost Breakdown</h5>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span>Subtotal:</span>
                    <span>${getCartTotal().toFixed(2)}</span>
                  </div>
                        <div className="flex justify-between">
                          <span>Delivery Fee:</span>
                          <span>${getDeliveryFee().toFixed(2)}</span>
                        </div>
                        <div className="border-t pt-2 flex justify-between font-bold text-lg">
                          <span>Total:</span>
                          <span>${getTotalWithFees().toFixed(2)}</span>
                        </div>
                </div>
              </div>
              
                    {/* Navigation Buttons */}
                    <div className="flex justify-between pt-6 border-t border-gray-200">
                <button
                        onClick={() => setCheckoutStep('details')}
                        className="px-6 py-2 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold transition-colors duration-200"
                >
                        Back to Details
                </button>
                <button
                        onClick={() => setCheckoutStep('confirmation')}
                        className="px-6 py-2 bg-hospital-green-500 hover:bg-hospital-green-600 text-white rounded-lg font-semibold transition-colors duration-200"
                >
                  Place Order
                </button>
                    </div>
                  </div>
                )}

                {checkoutStep === 'confirmation' && (
                  <div className="text-center space-y-6">
                    <div className="w-16 h-16 bg-hospital-green-100 rounded-full flex items-center justify-center mx-auto">
                      <CheckCircle className="w-8 h-8 text-hospital-green-600" />
                    </div>
                    <h4 className="text-2xl font-bold text-gray-900">Order Confirmed!</h4>
                    <p className="text-gray-600 max-w-md mx-auto">
                      Thank you for your order. We will contact you within 24 hours to confirm your prescription and arrange pickup or delivery.
                    </p>
                    
                    <div className="bg-gray-50 rounded-lg p-4 max-w-md mx-auto">
                      <h5 className="font-semibold text-gray-900 mb-2">Order Summary</h5>
                      <p className="text-sm text-gray-600">Order #: {Math.random().toString(36).substr(2, 9).toUpperCase()}</p>
                      <p className="text-sm text-gray-600">Total: ${getTotalWithFees().toFixed(2)}</p>
                      <p className="text-sm text-gray-600">Status: Processing</p>
                    </div>

                    <button
                      onClick={handleCheckout}
                      className="px-8 py-3 bg-hospital-green-500 hover:bg-hospital-green-600 text-white rounded-lg font-semibold transition-colors duration-200"
                    >
                      Return to Pharmacy
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
} 