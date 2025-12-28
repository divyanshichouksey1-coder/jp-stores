import { motion } from 'framer-motion';
import { TrendingUp, Clock, Sparkles } from 'lucide-react';
import { popularTimes } from '../data/catalog';

const PopularTimes = () => {
  const maxValue = Math.max(...popularTimes.map(t => t.value));

  return (
    <section className="py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-crisp-ivory via-royal-emerald/5 to-crisp-ivory relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-royal-emerald/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-soft-gold/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
      
      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-6 py-2 bg-royal-emerald/10 text-royal-emerald font-semibold rounded-full text-sm uppercase tracking-wider mb-6 border border-royal-emerald/20"
          >
            <Clock className="w-4 h-4" />
            Smart Shopping
          </motion.span>
          <div className="flex items-center justify-center gap-4 mb-6">
            <TrendingUp className="w-10 h-10 text-royal-emerald" strokeWidth={2} />
            <h2 className="text-5xl sm:text-6xl md:text-7xl font-bold text-royal-emerald">
              Popular Times
            </h2>
          </div>
          <p className="text-xl text-royal-emerald/70 max-w-2xl mx-auto leading-relaxed">
            Plan your visit for the best shopping experience
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-white rounded-3xl p-10 premium-shadow-lg hover:premium-shadow transition-all duration-500 relative overflow-hidden luxury-border"
        >
          {/* Decorative Background */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-soft-gold/5 rounded-full blur-3xl -mr-40 -mt-40" />
          
          <div className="relative z-10">
            <div className="grid grid-cols-4 sm:grid-cols-8 gap-6 items-end mb-8">
              {popularTimes.map((time, index) => {
                const height = (time.value / maxValue) * 100;
                const isPeak = time.value >= 80;
                const isModerate = time.value >= 50 && time.value < 80;
                
                return (
                  <motion.div
                    key={time.hour}
                    initial={{ opacity: 0, scaleY: 0 }}
                    whileInView={{ opacity: 1, scaleY: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.05, type: "spring" }}
                    className="flex flex-col items-center gap-3 group"
                  >
                    <div className="relative w-full flex flex-col items-center justify-end h-40">
                      <motion.div
                        className={`w-full rounded-t-2xl ${
                          isPeak
                            ? 'bg-gradient-to-t from-red-500 via-red-400 to-red-300'
                            : isModerate
                            ? 'bg-gradient-to-t from-royal-emerald via-royal-emerald/90 to-royal-emerald/80'
                            : 'bg-gradient-to-t from-royal-emerald/80 via-royal-emerald/70 to-royal-emerald/60'
                        } premium-shadow group-hover:scale-105 transition-transform duration-300`}
                        style={{ height: `${height}%` }}
                        whileHover={{ scale: 1.1 }}
                        transition={{ type: "spring", stiffness: 300 }}
                      />
                      <motion.span
                        className="absolute -bottom-8 text-sm font-bold text-royal-emerald whitespace-nowrap"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.05 + 0.3 }}
                      >
                        {time.value}%
                      </motion.span>
                    </div>
                    <span className="text-sm font-semibold text-royal-emerald mt-10">
                      {time.label}
                    </span>
                  </motion.div>
                );
              })}
            </div>
            
            <div className="mt-16 pt-8 border-t-2 border-royal-emerald/10">
              <div className="flex items-center justify-center gap-3 mb-4">
                <Sparkles className="w-5 h-5 text-soft-gold" />
                <p className="text-center text-royal-emerald font-semibold text-lg">
                  Best Time to Visit
                </p>
                <Sparkles className="w-5 h-5 text-soft-gold" />
              </div>
              <p className="text-center text-royal-emerald/70 leading-relaxed">
                Visit between <span className="font-bold text-royal-emerald">8-10 AM</span> or <span className="font-bold text-royal-emerald">2-4 PM</span> for a more relaxed shopping experience
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PopularTimes;
