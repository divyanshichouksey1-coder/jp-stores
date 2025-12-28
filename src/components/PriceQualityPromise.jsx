import { motion } from 'framer-motion';
import { Star, Quote, Sparkles, Award } from 'lucide-react';
import { testimonials } from '../data/catalog';

const PriceQualityPromise = () => {
  return (
    <section className="py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-royal-emerald via-royal-emerald/98 to-royal-emerald relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, rgba(212, 175, 55, 0.5) 1px, transparent 0)`,
          backgroundSize: '60px 60px'
        }} />
      </div>
      
      {/* Decorative Elements */}
      <div className="absolute top-20 left-20 w-64 h-64 bg-soft-gold/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-20 w-80 h-80 bg-soft-gold/5 rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-6 py-2 glassmorphism-dark rounded-full mb-8 border border-soft-gold/30"
          >
            <Award className="w-5 h-5 text-soft-gold" />
            <span className="text-sm font-semibold text-crisp-ivory tracking-wide">OUR PROMISE</span>
          </motion.div>
          
          <h2 className="text-5xl sm:text-6xl md:text-7xl font-bold text-crisp-ivory mb-8 leading-tight">
            Premium Quality,
            <br />
            <span className="text-gradient">Community Prices</span>
          </h2>
          
          <div className="flex items-center justify-center gap-3 mb-12">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, type: "spring" }}
                >
                  <Star
                    className={`w-10 h-10 ${i < 4.5 ? 'fill-soft-gold text-soft-gold' : 'fill-none text-crisp-ivory/20'}`}
                    strokeWidth={1.5}
                  />
                </motion.div>
              ))}
            </div>
            <motion.span 
              className="text-4xl font-bold text-crisp-ivory ml-4"
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
            >
              4.5
            </motion.span>
            <motion.span
              className="text-xl text-crisp-ivory/80 ml-2"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7 }}
            >
              Rating
            </motion.span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="relative group"
            >
              <div className="glassmorphism-dark rounded-3xl p-10 premium-shadow-lg hover:premium-shadow transition-all duration-500 border border-soft-gold/20 relative overflow-hidden">
                {/* Decorative Corner */}
                <div className="absolute top-0 right-0 w-40 h-40 bg-soft-gold/5 rounded-full blur-3xl -mr-20 -mt-20" />
                
                {/* Quote Icon */}
                <div className="absolute top-6 left-6 w-16 h-16 bg-soft-gold/10 rounded-2xl flex items-center justify-center border border-soft-gold/20">
                  <Quote className="w-8 h-8 text-soft-gold" strokeWidth={1.5} />
                </div>
                
                <div className="relative z-10 pt-8">
                  <p className="text-xl text-crisp-ivory/90 mb-6 leading-relaxed italic font-light">
                    "{testimonial.quote}"
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-soft-gold/20 to-soft-gold/10 border border-soft-gold/30 flex items-center justify-center">
                      <Sparkles className="w-6 h-6 text-soft-gold" />
                    </div>
                    <p className="text-sm text-crisp-ivory/70 font-semibold uppercase tracking-wider">
                      — {testimonial.author}
                    </p>
                  </div>
                </div>
                
                {/* Shine Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PriceQualityPromise;
