import { useRef } from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import Hero from './components/Hero';
import StoreStatus from './components/StoreStatus';
import SmartCatalog from './components/SmartCatalog';
import PriceQualityPromise from './components/PriceQualityPromise';
import LocationLogistics from './components/LocationLogistics';
import PopularTimes from './components/PopularTimes';
import WhatsAppButton from './components/WhatsAppButton';

function App() {
  const catalogRef = useRef(null);
  const locationRef = useRef(null);

  const scrollToSection = (ref) => {
    ref.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleExploreClick = () => {
    scrollToSection(catalogRef);
  };

  const handleFindStoreClick = () => {
    scrollToSection(locationRef);
  };

  return (
    <div className="min-h-screen bg-crisp-ivory">
      {/* Premium Header */}
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="sticky top-0 z-40 glassmorphism border-b border-royal-emerald/10 premium-shadow"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center justify-between gap-3 min-w-0">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="cursor-pointer flex-shrink-0"
            >
              <h1 className="text-2xl sm:text-3xl font-bold text-royal-emerald flex items-center gap-2">
                <span className="font-light">JP</span>
                <span className="text-gradient font-bold">Stores</span>
                <Sparkles className="w-4 h-4 text-soft-gold hidden sm:block" />
              </h1>
              <p className="text-xs text-royal-emerald/70 font-medium">Thiruverkadu</p>
            </motion.div>
            <div className="flex-shrink-0">
              <StoreStatus />
            </div>
          </div>
        </div>
      </motion.header>

      {/* Hero Section */}
      <Hero 
        onExploreClick={handleExploreClick}
        onFindStoreClick={handleFindStoreClick}
      />

      {/* Smart Catalog */}
      <div ref={catalogRef}>
        <SmartCatalog />
      </div>

      {/* Price to Quality Promise */}
      <PriceQualityPromise />

      {/* Location & Logistics */}
      <div ref={locationRef}>
        <LocationLogistics />
      </div>

      {/* Popular Times */}
      <PopularTimes />

      {/* WhatsApp Button */}
      <WhatsAppButton />

      {/* Premium Footer */}
      <footer className="relative bg-gradient-to-br from-royal-emerald via-royal-emerald/98 to-royal-emerald text-crisp-ivory py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, rgba(212, 175, 55, 0.3) 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }} />
        </div>
        
        {/* Decorative Elements */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-soft-gold/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-soft-gold/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
        
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center justify-center gap-3 mb-6">
              <Sparkles className="w-6 h-6 text-soft-gold" />
              <h3 className="text-4xl font-bold text-crisp-ivory">
                <span className="text-gradient">JP Stores</span>
              </h3>
              <Sparkles className="w-6 h-6 text-soft-gold" />
            </div>
            
            <div className="space-y-3 mb-10">
              <p className="text-lg text-crisp-ivory/90 font-medium">17A, Bharathi Nagar, Thiruverkadu</p>
              <p className="text-lg text-crisp-ivory/90 font-medium">Phone: 098679 85567</p>
            </div>
            
            <div className="pt-8 border-t border-crisp-ivory/20">
              <p className="text-crisp-ivory/70 text-sm">
                © {new Date().getFullYear()} JP Stores Thiruverkadu. All rights reserved.
              </p>
              <p className="text-crisp-ivory/60 text-xs mt-2">
                Premium Quality, Community Prices
              </p>
            </div>
          </motion.div>
        </div>
      </footer>
    </div>
  );
}

export default App;
