# JP Stores Thiruverkadu - High-End Modern Retail Application

A premium, full-stack React application for JP Stores (Thiruverkadu), featuring a modern heritage design with luxury brand identity.

## Features

### 🎨 Luxury Brand Identity
- **Theme**: Modern Heritage
- **Color Palette**: 
  - Royal Emerald (#043927)
  - Crisp Ivory (#FCFBF4)
  - Soft Gold (#D4AF37)
- **Typography**: Inter & Jost fonts
- Clean, minimalist, super-organized design

### ✨ High-End Functionality
- **Interactive Smart Catalog**: Visual Category Grid with 4 main categories
  - Organic Staples
  - Household Essentials
  - Daily Fresh
  - Premium Snacks

- **Price-to-Quality Promise Section**: 
  - 4.5-star rating display
  - Customer testimonials
  - "Premium Quality, Community Prices" messaging

- **Live Store Status Widget**: 
  - Real-time open/closed status
  - Dynamic messaging based on store hours (8:30 AM - 10:00 PM)

- **WhatsApp Quick-Order**: 
  - Glassmorphism-styled floating button
  - Direct WhatsApp integration for grocery orders

### 📍 Location & Logistics
- Customized Google Maps embed
- One-tap navigation ("Get Directions")
- Direct call feature (098679 85567)
- Address: 17A, Bharathi Nagar, Thiruverkadu

### 📊 Popular Times Widget
- Visual bar chart showing best shopping times
- Helps customers avoid peak hours
- Data-driven insights

### 🎭 User Experience
- **Hero Section**: Smooth fade-in animations with CTAs
- **Micro-interactions**: Card hover effects, smooth transitions
- **Mobile-First**: Optimized for all devices
- **SEO Optimized**: Meta tags for "Best Grocery Store Thiruverkadu"

## Tech Stack

- **React 19** - UI framework
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Lucide React** - Icon library

## Getting Started

### Prerequisites
- Node.js 18+ and npm

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

4. Preview production build:
```bash
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── Hero.jsx              # Hero section with CTAs
│   ├── StoreStatus.jsx       # Live store status widget
│   ├── SmartCatalog.jsx      # Interactive category grid
│   ├── PriceQualityPromise.jsx  # Rating and testimonials
│   ├── LocationLogistics.jsx    # Maps and contact info
│   ├── PopularTimes.jsx         # Shopping times chart
│   └── WhatsAppButton.jsx       # Floating WhatsApp button
├── data/
│   └── catalog.js            # Category and testimonial data
├── utils/
│   └── storeStatus.js       # Store hours logic
├── App.jsx                  # Main application component
├── main.jsx                 # Entry point
└── index.css                # Global styles and Tailwind
```

## Customization

### Store Hours
Edit `src/utils/storeStatus.js` to change store operating hours.

### Categories
Modify `src/data/catalog.js` to update product categories and testimonials.

### Colors
Update `tailwind.config.js` to customize the color palette.

## SEO Keywords

Optimized for:
- Best Grocery Store Thiruverkadu
- Quality Provisions Chennai
- Affordable Supermarket Thiruverkadu

## License

© 2024 JP Stores Thiruverkadu. All rights reserved.
