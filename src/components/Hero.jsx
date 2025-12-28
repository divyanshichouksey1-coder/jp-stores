import { motion } from 'framer-motion';
import { ArrowRight, MapPin, Sparkles } from 'lucide-react';

const Hero = ({ onExploreClick, onFindStoreClick }) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden premium-gradient">
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, rgba(212, 175, 55, 0.3) 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
      </div>
      
      {/* Elegant Overlay Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-royal-emerald/90 via-royal-emerald/95 to-royal-emerald/98" />
      <div className="absolute inset-0 bg-gradient-to-t from-royal-emerald via-transparent to-transparent" />
      
      {/* Floating Gold Accents */}
      <motion.div
        className="absolute top-20 left-10 w-32 h-32 bg-soft-gold/10 rounded-full blur-3xl"
        animate={{
          y: [0, 30, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div
        className="absolute bottom-20 right-10 w-40 h-40 bg-soft-gold/10 rounded-full blur-3xl"
        animate={{
          y: [0, -30, 0],
          scale: [1, 1.3, 1],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1
        }}
      />
      
      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          {/* Premium Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="inline-flex items-center gap-2 px-6 py-2 glassmorphism-dark rounded-full mb-8 border border-soft-gold/30"
          >
            <Sparkles className="w-4 h-4 text-soft-gold" />
            <span className="text-sm font-semibold text-crisp-ivory tracking-wide">PREMIUM QUALITY SINCE 2020</span>
          </motion.div>
          
          <motion.h1 
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-crisp-ivory mb-8 leading-[1.1] tracking-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            <span className="block font-light">The Heart of</span>
            <span className="block text-gradient font-bold mt-2">Thiruverkadu's</span>
            <span className="block font-light mt-2">Daily Needs</span>
          </motion.h1>
          
          <motion.p 
            className="text-xl sm:text-2xl md:text-3xl text-crisp-ivory/90 mb-12 max-w-4xl mx-auto font-light leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            Where <span className="text-soft-gold font-semibold">Premium Quality</span> meets <span className="text-soft-gold font-semibold">Community Prices</span>
            <br className="hidden sm:block" />
            <span className="text-lg sm:text-xl text-crisp-ivory/70 mt-2 block">Your trusted neighborhood store for fresh groceries and daily essentials</span>
          </motion.p>
          
          <motion.div 
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
          >
            <motion.button
              onClick={onExploreClick}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="group relative px-10 py-5 gold-gradient text-royal-emerald font-bold text-lg rounded-2xl premium-shadow-lg hover:premium-shadow transition-all duration-300 flex items-center gap-3 overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-3">
                Explore Catalog
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
            </motion.button>
            
            <motion.button
              onClick={onFindStoreClick}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="group px-10 py-5 bg-transparent border-2 border-crisp-ivory/50 text-crisp-ivory font-bold text-lg rounded-2xl hover:bg-crisp-ivory/10 hover:border-crisp-ivory hover:backdrop-blur-sm transition-all duration-300 flex items-center gap-3 backdrop-blur-sm"
            >
              <MapPin className="w-5 h-5" />
              Find Store
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
      
      {/* Elegant Bottom Transition */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-crisp-ivory via-crisp-ivory/80 to-transparent" />
      
      {/* Decorative Bottom Border */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-soft-gold to-transparent" />
    </section>
  );
};

export default Hero;
