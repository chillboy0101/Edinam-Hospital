# Edinam Hospital Website

A comprehensive, modern hospital website built with Next.js, React, and TypeScript. This project includes all the features requested for the Edinam Hospital online presence.

## 🏥 Features

### ✅ Core Features Implemented

1. **Online Appointment Booking System**
   - Comprehensive booking form with date/time selection
   - Department selection
   - Insurance information
   - Emergency appointment options
   - Real-time validation and confirmation

2. **FAQ Section**
   - Expandable questions and answers
   - Common hospital queries covered
   - Easy navigation and search

3. **VR/3D Tour**
   - Interactive 3D hospital visualization
   - Built with Three.js and React Three Fiber
   - Auto-rotate and manual navigation
   - Tour highlights and accessibility information

4. **Automated Reminding System**
   - Email notifications for appointments
   - SMS reminders (simulated)
   - Calendar integration

5. **Chatbot with Doctor Handoff**
   - AI-powered chat assistant
   - Real-time doctor handoff capability
   - Quick action buttons
   - Medical advice routing

6. **Pharmacy Ordering System**
   - Complete medication catalog
   - Search and filter functionality
   - Shopping cart system
   - Prescription and OTC medications
   - Checkout process

7. **White and Green Color Scheme**
   - Professional hospital branding
   - Consistent color palette throughout
   - Accessible design

## 🚀 Technology Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS
- **3D Graphics**: Three.js, React Three Fiber
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Notifications**: React Hot Toast
- **Forms**: React Hook Form

## 📁 Project Structure

```
edinam-hospital-website/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── Header.tsx
│   ├── Hero.tsx
│   ├── Services.tsx
│   ├── AppointmentBooking.tsx
│   ├── FAQ.tsx
│   ├── VRTour.tsx
│   ├── Pharmacy.tsx
│   ├── Chatbot.tsx
│   └── Footer.tsx
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── README.md
```

## 🛠️ Installation & Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run Development Server**
   ```bash
   npm run dev
   ```

3. **Build for Production**
   ```bash
   npm run build
   npm start
   ```

## 🎯 Key Features Breakdown

### Appointment Booking System
- **Form Validation**: Real-time validation for all required fields
- **Department Selection**: Choose from 8 medical departments
- **Time Slots**: Pre-defined appointment times
- **Confirmation**: Success page with appointment details
- **Responsive Design**: Works on all devices

### VR Tour System
- **3D Hospital Model**: Interactive hospital building
- **Navigation Controls**: Rotate, zoom, and pan
- **Auto-rotate**: Automatic tour mode
- **Tour Information**: Detailed facility descriptions
- **Accessibility**: Wheelchair and accessibility features listed

### Pharmacy System
- **Product Catalog**: 6 sample medications with categories
- **Search & Filter**: Find medications by name or category
- **Shopping Cart**: Add/remove items with quantity control
- **Checkout Process**: Order summary and confirmation
- **Prescription Handling**: Clear prescription vs OTC distinction

### Chatbot System
- **AI Responses**: Context-aware responses to common queries
- **Doctor Handoff**: Seamless transition to medical professionals
- **Quick Actions**: Pre-defined buttons for common requests
- **Real-time Chat**: Live typing indicators and timestamps
- **Medical Routing**: Directs users to appropriate services

## 🎨 Design Features

- **Professional Hospital Theme**: Clean, medical-grade design
- **Green Color Palette**: #22c55e primary green with variations
- **Responsive Layout**: Mobile-first design approach
- **Accessibility**: WCAG compliant design elements
- **Modern UI**: Smooth animations and transitions

## 📱 Responsive Design

- **Mobile**: Optimized for smartphones
- **Tablet**: Touch-friendly interface
- **Desktop**: Full-featured experience
- **Cross-browser**: Compatible with all modern browsers

## 🔧 Customization

### Colors
The hospital green theme can be customized in `tailwind.config.js`:
```javascript
'hospital-green': {
  500: '#22c55e', // Primary green
  600: '#16a34a', // Darker green
  // ... other shades
}
```

### Content
- Update hospital information in component files
- Modify appointment time slots in `AppointmentBooking.tsx`
- Add/remove pharmacy products in `Pharmacy.tsx`
- Customize chatbot responses in `Chatbot.tsx`

## 🚀 Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Connect repository to Vercel
3. Deploy automatically

### Other Platforms
- **Netlify**: Build command: `npm run build`
- **AWS Amplify**: Connect Git repository
- **Traditional Hosting**: Upload build folder

## 📞 Support & Contact

For technical support or customization requests:
- **Email**: support@edinhospital.com
- **Phone**: +1 (555) 123-4567
- **Hours**: Monday-Friday 8AM-6PM

## 📄 License

This project is proprietary software developed for Edinam Hospital.
All rights reserved.

---

**Built with ❤️ for Edinam Hospital**

*This website demonstrates modern web development practices with a focus on user experience, accessibility, and healthcare industry standards.* 