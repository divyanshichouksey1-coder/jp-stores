import { motion } from 'framer-motion';
import { MessageCircle, Sparkles } from 'lucide-react';

const WhatsAppButton = () => {
  const phoneNumber = "919867985567";
  const message = encodeURIComponent("Hello! I'd like to place an order. Here's my grocery list:");
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  const handleClick = () => {
    window.open(whatsappUrl, '_blank');
  };

  return (
    <motion.button
      onClick={handleClick}
      initial={{ scale: 0, rotate: -180 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ 
        type: "spring", 
        stiffness: 260, 
        damping: 20,
        delay: 1 
      }}
      whileHover={{ scale: 1.1, rotate: 5 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-8 right-8 z-50 glassmorphism rounded-2xl p-5 premium-shadow-lg hover:premium-shadow transition-all duration-300 group border border-soft-gold/30"
      aria-label="Order via WhatsApp"
    >
      <div className="flex items-center gap-4">
        <motion.div
          className="relative bg-gradient-to-br from-green-500 to-green-600 rounded-2xl p-4 group-hover:from-green-600 group-hover:to-green-700 transition-all duration-300 premium-shadow"
          whileHover={{ rotate: [0, -10, 10, -10, 0] }}
          transition={{ duration: 0.5 }}
        >
          <MessageCircle className="w-7 h-7 text-white" strokeWidth={2.5} />
          <motion.div
            className="absolute -top-1 -right-1 w-4 h-4 bg-soft-gold rounded-full border-2 border-white"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.div>
        <div className="hidden sm:block">
          <span className="text-royal-emerald font-bold text-lg block group-hover:text-royal-emerald/90 transition-colors">
            Order via WhatsApp
          </span>
          <span className="text-xs text-royal-emerald/60 flex items-center gap-1 mt-1">
            <Sparkles className="w-3 h-3 text-soft-gold" />
            Quick & Easy
          </span>
        </div>
      </div>
      
      {/* Shine Effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 rounded-2xl" />
    </motion.button>
  );
};

export default WhatsAppButton;
