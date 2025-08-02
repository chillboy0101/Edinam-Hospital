'use client'

import { useState, useRef, useEffect } from 'react'
import { X, Send, User, Bot, Phone, MessageCircle } from 'lucide-react'

interface Message {
  id: string
  text: string
  sender: 'user' | 'bot' | 'doctor'
  timestamp: Date
}

export default function Chatbot({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hello! I'm your Edinam Hospital assistant. How can I help you today?",
      sender: 'bot',
      timestamp: new Date()
    }
  ])
  const [inputText, setInputText] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [isDoctorHandoff, setIsDoctorHandoff] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const scrollPositionRef = useRef<number>(0)

  // Simple scroll lock that doesn't interfere with header
  useEffect(() => {
    if (isOpen) {
      // Just hide overflow - no position manipulation
      document.body.style.overflow = 'hidden'
    } else {
      // Restore overflow
      document.body.style.overflow = ''
    }

    // Cleanup on unmount
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  // Close modal with Escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose()
      }
    }

    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [isOpen, onClose])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const botResponses = {
    'appointment': "I can help you book an appointment! You can use our online booking system or call us at +1 (555) 123-4567. Would you like me to connect you with a doctor for immediate assistance?",
    'emergency': "For medical emergencies, please call 911 immediately or visit our emergency department. I can also connect you with a doctor right now if you need immediate medical advice.",
    'pharmacy': "Our pharmacy offers both prescription and over-the-counter medications. You can order online through our pharmacy section or visit us in person. Would you like to speak with a pharmacist?",
    'hours': "Our main hospital operates Monday through Friday from 8:00 AM to 6:00 PM, and Saturdays from 9:00 AM to 2:00 PM. Our emergency department is open 24/7.",
    'location': "We're located at 123 Hospital Drive, Medical City. We have free parking available and are easily accessible by public transportation.",
    'insurance': "We accept most major insurance plans including Medicare, Medicaid, and private insurance providers. Please contact our billing department for specific coverage verification.",
    'default': "I understand you're asking about that. Let me connect you with a doctor who can provide more specific medical advice and assistance."
  }

  const handleSendMessage = async () => {
    if (!inputText.trim()) return
    
    // Validate message length
    if (inputText.trim().length > 500) {
      return // Don't send very long messages
    }

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      sender: 'user',
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInputText('')
    setIsTyping(true)

    // Simulate bot response
    setTimeout(() => {
      const lowerText = inputText.toLowerCase()
      let response = botResponses.default

      if (lowerText.includes('appointment') || lowerText.includes('book')) {
        response = botResponses.appointment
      } else if (lowerText.includes('emergency') || lowerText.includes('urgent')) {
        response = botResponses.emergency
      } else if (lowerText.includes('pharmacy') || lowerText.includes('medication')) {
        response = botResponses.pharmacy
      } else if (lowerText.includes('hours') || lowerText.includes('time')) {
        response = botResponses.hours
      } else if (lowerText.includes('location') || lowerText.includes('address')) {
        response = botResponses.location
      } else if (lowerText.includes('insurance')) {
        response = botResponses.insurance
      }

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: response,
        sender: 'bot',
        timestamp: new Date()
      }

      setMessages(prev => [...prev, botMessage])
      setIsTyping(false)

      // Check if doctor handoff is needed
      if (response.includes('connect you with a doctor') || response.includes('immediate assistance')) {
        setTimeout(() => {
          const handoffMessage: Message = {
            id: (Date.now() + 2).toString(),
            text: "I'm connecting you with Dr. Sarah Johnson, our on-call physician. She'll be with you shortly to provide personalized medical assistance.",
            sender: 'bot',
            timestamp: new Date()
          }
          setMessages(prev => [...prev, handoffMessage])
          setIsDoctorHandoff(true)
        }, 2000)
      }
    }, 1500)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const handleDoctorHandoff = () => {
    const doctorMessage: Message = {
      id: Date.now().toString(),
      text: "Hello, this is Dr. Sarah Johnson. I understand you need medical assistance. Can you please describe your symptoms or concern so I can help you better?",
      sender: 'doctor',
      timestamp: new Date()
    }
    setMessages(prev => [...prev, doctorMessage])
  }

  if (!isOpen) return null

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose()
    }
  }

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      onClick={handleBackdropClick}
    >
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md h-[600px] flex flex-col">
        {/* Header */}
        <div className="bg-hospital-green-500 text-white p-4 rounded-t-2xl flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
              <MessageCircle className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-semibold">Edinam Hospital Assistant</h3>
              <p className="text-sm opacity-90">
                {isDoctorHandoff ? 'Connected with Dr. Sarah Johnson' : 'AI Assistant'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-white hover:text-gray-200 transition-colors duration-200"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                  message.sender === 'user'
                    ? 'bg-hospital-green-500 text-white'
                    : message.sender === 'doctor'
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-100 text-gray-900'
                }`}
              >
                <div className="flex items-center space-x-2 mb-1">
                  {message.sender === 'user' ? (
                    <User className="w-4 h-4" />
                  ) : message.sender === 'doctor' ? (
                    <Phone className="w-4 h-4" />
                  ) : (
                    <Bot className="w-4 h-4" />
                  )}
                  <span className="text-xs opacity-75">
                    {message.sender === 'doctor' ? 'Dr. Sarah Johnson' : 
                     message.sender === 'user' ? 'You' : 'Assistant'}
                  </span>
                </div>
                <p className="text-sm">{message.text}</p>
                <p className="text-xs opacity-75 mt-1">
                  {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>
          ))}
          
          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-gray-100 text-gray-900 px-4 py-2 rounded-lg">
                <div className="flex items-center space-x-2">
                  <Bot className="w-4 h-4" />
                  <span className="text-xs opacity-75">Assistant</span>
                </div>
                <div className="flex space-x-1 mt-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Doctor Handoff Button */}
        {isDoctorHandoff && !messages.some(m => m.sender === 'doctor') && (
          <div className="px-4 pb-2">
            <button
              onClick={handleDoctorHandoff}
              className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg font-semibold transition-colors duration-200 flex items-center justify-center space-x-2"
            >
              <Phone className="w-4 h-4" />
              <span>Connect with Doctor Now</span>
            </button>
          </div>
        )}

        {/* Input */}
        <div className="p-4 border-t border-gray-200">
          <div className="flex space-x-2">
            <input
              id="chatbotMessage"
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type your message..."
              maxLength={500}
              aria-label="Type your message to the hospital assistant"
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-hospital-green-500 focus:border-transparent"
            />
            <button
              onClick={handleSendMessage}
              disabled={!inputText.trim()}
              className="bg-hospital-green-500 hover:bg-hospital-green-600 disabled:bg-gray-300 text-white p-2 rounded-lg transition-colors duration-200"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
          
          {/* Character counter */}
          {inputText.length > 0 && (
            <div className="text-xs text-gray-500 mt-1 text-right">
              {inputText.length}/500
            </div>
          )}
          
          {/* Quick Actions */}
          <div className="flex flex-wrap gap-2 mt-3">
            {['Book Appointment', 'Emergency', 'Pharmacy', 'Hours'].map((action) => (
              <button
                key={action}
                onClick={() => setInputText(action)}
                className="text-xs bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1 rounded-full transition-colors duration-200"
              >
                {action}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
} 