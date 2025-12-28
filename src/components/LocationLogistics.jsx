import { motion } from 'framer-motion';
import { MapPin, Phone, Navigation, Sparkles } from 'lucide-react';

const LocationLogistics = () => {
  const address = "17A, Bharathi Nagar, Thiruverkadu";
  const phone = "09867985567";
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}`;

  const handleCall = () => {
    window.location.href = `tel:${phone}`;
  };

  const handleDirections = () => {
    window.open(directionsUrl, '_blank');
  };

  return (
    <section className="py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-royal-emerald/5 via-crisp-ivory to-crisp-ivory relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-soft-gold/5 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-block px-6 py-2 bg-royal-emerald/10 text-royal-emerald font-semibold rounded-full text-sm uppercase tracking-wider mb-6 border border-royal-emerald/20"
          >
            Find Us
          </motion.span>
          <h2 className="text-5xl sm:text-6xl md:text-7xl font-bold text-royal-emerald mb-6 leading-tight">
            Visit Our
            <span className="block text-gradient mt-2">Premium Store</span>
          </h2>
          <p className="text-xl text-royal-emerald/70 max-w-3xl mx-auto leading-relaxed">
            Located in the heart of Thiruverkadu, easily accessible and welcoming
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Map Container */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="rounded-3xl overflow-hidden premium-shadow-lg hover:premium-shadow transition-all duration-500 relative group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-royal-emerald/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 pointer-events-none" />
            <iframe
              src={`https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed&zoom=15`}
              width="100%"
              height="500"
              style={{ border: 0, filter: 'grayscale(20%) contrast(1.1) brightness(0.95)' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="JP Stores Location"
              className="w-full"
            />
          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="bg-white rounded-3xl p-10 premium-shadow-lg hover:premium-shadow transition-all duration-500 relative overflow-hidden luxury-border">
              {/* Decorative Background */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-soft-gold/5 rounded-full blur-3xl -mr-32 -mt-32" />
              
              <div className="relative z-10 space-y-8">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="flex items-start gap-6"
                >
                  <div className="p-5 bg-gradient-to-br from-royal-emerald/10 to-royal-emerald/5 rounded-2xl border border-royal-emerald/20">
                    <MapPin className="w-8 h-8 text-royal-emerald" strokeWidth={2} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-royal-emerald mb-3 flex items-center gap-2">
                      Address
                      <Sparkles className="w-5 h-5 text-soft-gold" />
                    </h3>
                    <p className="text-lg text-royal-emerald/80 leading-relaxed">
                      {address}
                    </p>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                  className="flex items-start gap-6"
                >
                  <div className="p-5 bg-gradient-to-br from-soft-gold/20 to-soft-gold/10 rounded-2xl border border-soft-gold/30">
                    <Phone className="w-8 h-8 text-royal-emerald" strokeWidth={2} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-royal-emerald mb-3 flex items-center gap-2">
                      Phone
                      <Sparkles className="w-5 h-5 text-soft-gold" />
                    </h3>
                    <a
                      href={`tel:${phone}`}
                      className="text-xl text-royal-emerald/80 hover:text-royal-emerald transition-colors font-semibold"
                    >
                      {phone}
                    </a>
                  </div>
                </motion.div>

                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <motion.button
                    onClick={handleDirections}
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex-1 px-8 py-5 premium-gradient text-crisp-ivory font-bold text-lg rounded-2xl premium-shadow-lg hover:premium-shadow transition-all duration-300 flex items-center justify-center gap-3 group"
                  >
                    <Navigation className="w-6 h-6 group-hover:rotate-12 transition-transform" />
                    Get Directions
                  </motion.button>
                  
                  <motion.button
                    onClick={handleCall}
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex-1 px-8 py-5 gold-gradient text-royal-emerald font-bold text-lg rounded-2xl premium-shadow-lg hover:premium-shadow transition-all duration-300 flex items-center justify-center gap-3 group"
                  >
                    <Phone className="w-6 h-6 group-hover:scale-110 transition-transform" />
                    Call Now
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default LocationLogistics;
