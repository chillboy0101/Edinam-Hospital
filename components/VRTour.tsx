'use client'

import { useState, useEffect } from 'react'
import { Play, Pause, RotateCcw, Maximize2, ArrowLeft, ArrowRight, X } from 'lucide-react'

export default function VRTour() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [currentView, setCurrentView] = useState(0)
  const [isTourVideoOpen, setIsTourVideoOpen] = useState(false)
  
  // Video controls state
  const [isVideoPlaying, setIsVideoPlaying] = useState(false)
  const [videoProgress, setVideoProgress] = useState(0)
  const [currentTime, setCurrentTime] = useState(0)
  const [totalDuration] = useState(510) // 8:30 in seconds
  const [isVideoFullscreen, setIsVideoFullscreen] = useState(false)
  const [isTourFullscreenModal, setIsTourFullscreenModal] = useState(false)

  // Simple scroll lock that doesn't interfere with other functionality
  useEffect(() => {
    if (isTourVideoOpen) {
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
  }, [isTourVideoOpen])

  // Close modals on Escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isTourVideoOpen) {
          setIsTourVideoOpen(false)
        }
        if (isTourFullscreenModal) {
          setIsTourFullscreenModal(false)
        }
      }
    }

    if (isTourVideoOpen || isTourFullscreenModal) {
      document.addEventListener('keydown', handleEscape)
    }

    return () => {
      document.removeEventListener('keydown', handleEscape)
    }
  }, [isTourVideoOpen, isTourFullscreenModal])

  // Video progress simulation
  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isVideoPlaying && videoProgress < 100) {
      interval = setInterval(() => {
        setVideoProgress(prev => {
          const newProgress = prev + (100 / totalDuration) * 0.1
          setCurrentTime(prev => prev + 0.1)
          return newProgress >= 100 ? 100 : newProgress
        })
      }, 100)
    }

    return () => {
      if (interval) clearInterval(interval)
    }
  }, [isVideoPlaying, videoProgress, totalDuration])

  // Reset video when modal opens
  useEffect(() => {
    if (isTourVideoOpen) {
      setVideoProgress(0)
      setCurrentTime(0)
      setIsVideoPlaying(false)
    }
  }, [isTourVideoOpen])

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      setIsTourVideoOpen(false)
    }
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const handleVideoPlayPause = () => {
    setIsVideoPlaying(!isVideoPlaying)
  }

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const clickX = e.clientX - rect.left
    const percentage = (clickX / rect.width) * 100
    const newTime = (percentage / 100) * totalDuration
    
    setVideoProgress(percentage)
    setCurrentTime(newTime)
  }

  const handleVideoFullscreen = () => {
    setIsVideoFullscreen(!isVideoFullscreen)
  }

  const handleTourPlayPause = () => {
    setIsPlaying(!isPlaying)
  }

  const tourViews = [
    {
      title: "Main Entrance",
      description: "Welcome to Edinam Hospital. Our main entrance provides easy access to all departments with 24/7 security and assistance.",
      image: "🏥",
      features: ["24/7 Security", "Wheelchair Accessible", "Information Desk", "Free Parking"]
    },
    {
      title: "Emergency Department",
      description: "State-of-the-art emergency care with rapid response teams and advanced medical equipment for critical care.",
      image: "🚨",
      features: ["Rapid Response", "Advanced Equipment", "Trauma Center", "Helicopter Pad"]
    },
    {
      title: "Patient Rooms",
      description: "Comfortable, modern patient rooms designed for optimal recovery with advanced monitoring systems.",
      image: "🛏️",
      features: ["Private Rooms", "Modern Amenities", "Patient Monitoring", "Family Accommodation"]
    },
    {
      title: "Operating Theaters",
      description: "Advanced surgical suites equipped with the latest medical technology and experienced surgical teams.",
      image: "⚕️",
      features: ["Robotic Surgery", "Minimally Invasive", "Expert Surgeons", "Advanced Imaging"]
    },
    {
      title: "Pharmacy",
      description: "Full-service pharmacy offering prescription and over-the-counter medications with expert consultation.",
      image: "💊",
      features: ["Prescription Services", "OTC Medications", "Expert Consultation", "Home Delivery"]
    }
  ]

  const handleTourFullscreen = () => {
    setIsTourFullscreenModal(!isTourFullscreenModal)
  }

  // Auto-advance tour when playing
  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentView((prev) => (prev + 1) % tourViews.length)
      }, 3000) // Change view every 3 seconds
    }

    return () => {
      if (interval) clearInterval(interval)
    }
  }, [isPlaying, tourViews.length])

  const nextView = () => {
    setCurrentView((prev) => (prev + 1) % tourViews.length)
  }

  const prevView = () => {
    setCurrentView((prev) => (prev - 1 + tourViews.length) % tourViews.length)
  }

  const currentTourView = tourViews[currentView]

  return (
    <section id="vr-tour" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Virtual Hospital Tour
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore our state-of-the-art facilities through our interactive virtual tour. 
            Get familiar with our hospital layout and amenities before your visit.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {/* Virtual Tour Viewer */}
          <div className="lg:col-span-2">
            <div className="relative bg-gradient-to-br from-hospital-green-50 to-white rounded-2xl overflow-hidden shadow-2xl">
              <div className="h-96 lg:h-[500px] relative">
                {/* Tour Display */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center space-y-6 p-8">
                    <div className="text-8xl mb-4 animate-pulse">
                      {currentTourView.image}
                    </div>
                    <h3 className="text-3xl font-bold text-gray-900">
                      {currentTourView.title}
                    </h3>
                    <p className="text-lg text-gray-600 max-w-2xl">
                      {currentTourView.description}
                    </p>
                  </div>
                </div>

                {/* Navigation Controls */}
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                  <button
                    onClick={prevView}
                    className="bg-white/80 hover:bg-white text-gray-700 p-3 rounded-full shadow-lg transition-all duration-200"
                    title="Previous View"
                  >
                    <ArrowLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={handleTourPlayPause}
                    className="bg-hospital-green-500 hover:bg-hospital-green-600 text-white p-3 rounded-full shadow-lg transition-all duration-200"
                    title={isPlaying ? "Pause" : "Play"}
                  >
                    {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                  </button>
                  <button
                    onClick={() => setCurrentView(0)}
                    className="bg-white/80 hover:bg-white text-gray-700 p-3 rounded-full shadow-lg transition-all duration-200"
                    title="Reset Tour"
                  >
                    <RotateCcw className="w-5 h-5" />
                  </button>
                  <button
                    onClick={handleTourFullscreen}
                    className="bg-white/80 hover:bg-white text-gray-700 p-3 rounded-full shadow-lg transition-all duration-200"
                    title="Fullscreen"
                  >
                    <Maximize2 className="w-5 h-5" />
                  </button>
                  <button
                    onClick={nextView}
                    className="bg-white/80 hover:bg-white text-gray-700 p-3 rounded-full shadow-lg transition-all duration-200"
                    title="Next View"
                  >
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>

                {/* Progress Indicator */}
                <div className="absolute bottom-16 left-1/2 transform -translate-x-1/2">
                  <div className="flex space-x-2">
                    {tourViews.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentView(index)}
                        className={`w-3 h-3 rounded-full transition-all duration-200 ${
                          index === currentView
                            ? 'bg-hospital-green-500'
                            : 'bg-gray-300 hover:bg-gray-400'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Tour Information */}
          <div className="space-y-6">
            <div className="bg-hospital-green-50 rounded-2xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Tour Highlights
              </h3>
              <div className="space-y-4">
                {tourViews.map((view, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center mt-1 ${
                      index === currentView ? 'bg-hospital-green-500' : 'bg-gray-300'
                    }`}>
                      <span className={`text-xs font-bold ${
                        index === currentView ? 'text-white' : 'text-gray-600'
                      }`}>
                        {index + 1}
                      </span>
                    </div>
                    <div>
                      <h4 className={`font-semibold ${
                        index === currentView ? 'text-hospital-green-600' : 'text-gray-900'
                      }`}>
                        {view.title}
                      </h4>
                      <p className="text-sm text-gray-600">{view.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gray-50 rounded-2xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Current Location: {currentTourView.title}
              </h3>
              <div className="space-y-3">
                {currentTourView.features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-hospital-green-500 rounded-full"></div>
                    <span className="text-sm text-gray-600">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-blue-50 rounded-2xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Accessibility Features
              </h3>
              <div className="space-y-2 text-sm text-gray-600">
                <p>• Wheelchair accessible entrances</p>
                <p>• Elevators to all floors</p>
                <p>• Accessible restrooms</p>
                <p>• Designated parking spaces</p>
                <p>• Audio guidance available</p>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Information */}
        <div className="text-center mt-12">
          <div className="bg-gradient-to-r from-hospital-green-500 to-hospital-green-600 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold text-white mb-4">
              Ready to Visit in Person?
            </h3>
            <p className="text-lg mb-6 opacity-90 text-white">
              Watch our hospital tour video or book your appointment today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => setIsTourVideoOpen(true)}
                className="bg-white text-hospital-green-600 hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold transition-colors duration-200"
              >
                Watch Hospital Tour
              </button>
              <button 
                onClick={() => {
                  const appointmentSection = document.getElementById('appointments')
                  if (appointmentSection) {
                    appointmentSection.scrollIntoView({ 
                      behavior: 'smooth',
                      block: 'start'
                    })
                  }
                }}
                className="border-2 border-white text-white hover:bg-white hover:text-hospital-green-600 px-8 py-3 rounded-lg font-semibold transition-colors duration-200"
              >
                Book Appointment
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Tour Fullscreen Modal */}
      {isTourFullscreenModal && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setIsTourFullscreenModal(false)
            }
          }}
        >
          <div className="bg-white rounded-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden shadow-2xl border border-gray-100">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-gradient-to-r from-hospital-green-500 to-hospital-green-600 text-white">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                  <span className="text-lg">🏥</span>
                </div>
                <h3 className="text-2xl font-bold">
                  Virtual Hospital Tour
                </h3>
              </div>
              <button
                onClick={() => setIsTourFullscreenModal(false)}
                className="text-white/80 hover:text-white transition-colors duration-200 bg-white/10 hover:bg-white/20 p-2 rounded-full"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Tour Content */}
            <div className="relative bg-gradient-to-br from-hospital-green-50 via-white to-hospital-green-50 overflow-hidden">
              <div className="h-[70vh] relative">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-5">
                  <div className="absolute inset-0" style={{
                    backgroundImage: `radial-gradient(circle at 25% 25%, #10b981 2px, transparent 2px), radial-gradient(circle at 75% 75%, #10b981 2px, transparent 2px)`,
                    backgroundSize: '50px 50px'
                  }}></div>
                </div>
                
                {/* Tour Display */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center space-y-8 p-12">
                    <div className="relative">
                      <div className="text-9xl mb-6 animate-pulse drop-shadow-lg">
                        {currentTourView.image}
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse"></div>
                    </div>
                    <div className="space-y-4">
                      <h3 className="text-4xl font-bold text-gray-900 drop-shadow-sm">
                        {currentTourView.title}
                      </h3>
                      <div className="w-24 h-1 bg-gradient-to-r from-hospital-green-500 to-hospital-green-600 mx-auto rounded-full"></div>
                      <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                        {currentTourView.description}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Navigation Controls */}
                <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-3">
                  <button
                    onClick={prevView}
                    className="bg-white/95 hover:bg-white text-gray-700 p-4 rounded-full shadow-xl transition-all duration-200 hover:scale-105 backdrop-blur-sm"
                    title="Previous View"
                  >
                    <ArrowLeft className="w-6 h-6" />
                  </button>
                  <button
                    onClick={handleTourPlayPause}
                    className="bg-gradient-to-r from-hospital-green-500 to-hospital-green-600 hover:from-hospital-green-600 hover:to-hospital-green-700 text-white p-4 rounded-full shadow-xl transition-all duration-200 hover:scale-105"
                    title={isPlaying ? "Pause" : "Play"}
                  >
                    {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
                  </button>
                  <button
                    onClick={() => setCurrentView(0)}
                    className="bg-white/95 hover:bg-white text-gray-700 p-4 rounded-full shadow-xl transition-all duration-200 hover:scale-105 backdrop-blur-sm"
                    title="Reset Tour"
                  >
                    <RotateCcw className="w-6 h-6" />
                  </button>
                  <button
                    onClick={nextView}
                    className="bg-white/95 hover:bg-white text-gray-700 p-4 rounded-full shadow-xl transition-all duration-200 hover:scale-105 backdrop-blur-sm"
                    title="Next View"
                  >
                    <ArrowRight className="w-6 h-6" />
                  </button>
                </div>

                {/* Progress Indicator */}
                <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2">
                  <div className="flex space-x-3">
                    {tourViews.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentView(index)}
                        className={`w-4 h-4 rounded-full transition-all duration-300 shadow-lg ${
                          index === currentView
                            ? 'bg-gradient-to-r from-hospital-green-500 to-hospital-green-600 scale-125'
                            : 'bg-gray-300 hover:bg-gray-400 hover:scale-110'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-6 border-t border-gray-200 bg-gradient-to-r from-hospital-green-50 to-white">
              <div className="flex items-center justify-center">
                <div className="text-center">
                  <div className="text-sm text-gray-600 mb-2">
                    View {currentView + 1} of {tourViews.length}
                  </div>
                  <div className="flex items-center justify-center space-x-2">
                    <div className="w-2 h-2 bg-hospital-green-500 rounded-full animate-pulse"></div>
                    <span className="text-xs text-gray-500">Virtual Tour Experience</span>
                    <div className="w-2 h-2 bg-hospital-green-500 rounded-full animate-pulse"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tour Video Modal */}
      {isTourVideoOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4"
          onClick={handleBackdropClick}
        >
                      <div className={`bg-white rounded-2xl overflow-hidden shadow-2xl transition-all duration-300 ${
              isVideoFullscreen ? 'fixed inset-0 z-50 rounded-none max-w-none max-h-none' : 'max-w-4xl w-full max-h-[90vh]'
            }`}>
            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h3 className="text-2xl font-bold text-gray-900">
                Hospital Tour Video
              </h3>
              <button
                onClick={() => setIsTourVideoOpen(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors duration-200"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Video Content */}
            <div className={`transition-all duration-300 ${isVideoFullscreen ? 'p-0' : 'p-6'}`}>
              <div className={`bg-gradient-to-br from-hospital-green-50 to-white rounded-xl overflow-hidden relative transition-all duration-300 ${
                isVideoFullscreen ? 'aspect-auto h-screen' : 'aspect-video'
              }`}>
                              {/* Fullscreen Exit Button for Video */}
              {isVideoFullscreen && (
                <button
                  onClick={handleVideoFullscreen}
                  className="absolute top-4 right-4 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-all duration-200 z-10"
                  title="Exit Fullscreen"
                >
                  <X className="w-5 h-5" />
                </button>
              )}

              {/* Video Placeholder - Replace with actual video */}
              <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <div className="text-6xl mb-4">🏥</div>
                    <h4 className="text-xl font-semibold text-gray-900">
                      Hospital Tour Video
                    </h4>
                    <p className="text-gray-600 max-w-md">
                      Experience a guided tour of our state-of-the-art facilities, 
                      including emergency departments, patient rooms, operating theaters, 
                      and more.
                    </p>
                    <div className="flex items-center justify-center space-x-4 mt-6">
                      <button 
                        onClick={handleVideoPlayPause}
                        className="bg-hospital-green-500 hover:bg-hospital-green-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-200 flex items-center space-x-2"
                      >
                        {isVideoPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                        <span>{isVideoPlaying ? 'Pause' : 'Play'} Tour Video</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Video Controls Overlay */}
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex items-center space-x-4 bg-black/50 rounded-full px-4 py-2">
                  <button 
                    onClick={handleVideoPlayPause}
                    className="text-white hover:text-gray-300 transition-colors duration-200"
                  >
                    {isVideoPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                  </button>
                  <div 
                    className="w-32 h-1 bg-gray-600 rounded-full cursor-pointer"
                    onClick={handleProgressClick}
                  >
                    <div 
                      className="h-full bg-hospital-green-500 rounded-full transition-all duration-200"
                      style={{ width: `${videoProgress}%` }}
                    ></div>
                  </div>
                  <span className="text-white text-sm">
                    {formatTime(currentTime)} / {formatTime(totalDuration)}
                  </span>
                  <button 
                    onClick={handleVideoFullscreen}
                    className="text-white hover:text-gray-300 transition-colors duration-200"
                    title={isVideoFullscreen ? "Exit Fullscreen" : "Fullscreen"}
                  >
                    <Maximize2 className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Tour Highlights */}
              <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-hospital-green-50 rounded-lg p-4">
                  <h5 className="font-semibold text-gray-900 mb-2">Main Entrance</h5>
                  <p className="text-sm text-gray-600">24/7 security and assistance</p>
                </div>
                <div className="bg-hospital-green-50 rounded-lg p-4">
                  <h5 className="font-semibold text-gray-900 mb-2">Emergency Department</h5>
                  <p className="text-sm text-gray-600">State-of-the-art emergency care</p>
                </div>
                <div className="bg-hospital-green-50 rounded-lg p-4">
                  <h5 className="font-semibold text-gray-900 mb-2">Patient Rooms</h5>
                  <p className="text-sm text-gray-600">Comfortable modern accommodations</p>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="flex items-center justify-between p-6 border-t border-gray-200">
              <p className="text-sm text-gray-600">
                Duration: 8 minutes 30 seconds
              </p>
              <div className="flex space-x-3">
                <button className="text-gray-600 hover:text-gray-900 transition-colors duration-200">
                  Download Tour Guide
                </button>
                <button 
                  onClick={() => {
                    setIsTourVideoOpen(false)
                    const appointmentSection = document.getElementById('appointments')
                    if (appointmentSection) {
                      appointmentSection.scrollIntoView({ 
                        behavior: 'smooth',
                        block: 'start'
                      })
                    }
                  }}
                  className="bg-hospital-green-500 hover:bg-hospital-green-600 text-white px-6 py-2 rounded-lg font-semibold transition-colors duration-200"
                >
                  Book Appointment
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
} 