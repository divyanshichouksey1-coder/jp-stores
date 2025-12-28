import { motion } from 'framer-motion';
import { Leaf, Home, Droplet, Cookie, ArrowRight } from 'lucide-react';
import { categories } from '../data/catalog';

const iconMap = {
  Leaf,
  Home,
  Droplet,
  Cookie,
};

const SmartCatalog = () => {
  return (
    <section className="py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-crisp-ivory via-crisp-ivory to-royal-emerald/5 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-soft-gold/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-royal-emerald/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
      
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
            Explore Our Collection
          </motion.span>
          <h2 className="text-5xl sm:text-6xl md:text-7xl font-bold text-royal-emerald mb-6 leading-tight">
            Premium
            <span className="block text-gradient mt-2">Product Categories</span>
          </h2>
          <p className="text-xl text-royal-emerald/70 max-w-3xl mx-auto leading-relaxed">
            Discover our meticulously curated selection of premium quality products, organized for your convenience
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((category, index) => {
            const Icon = iconMap[category.icon];
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -12, scale: 1.02 }}
                className="group relative"
              >
                <div className="relative h-full bg-white rounded-3xl premium-shadow-lg hover:premium-shadow transition-all duration-500 overflow-hidden luxury-border">
                  {/* Gradient Overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
                  
                  {/* Decorative Corner */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-soft-gold/5 rounded-full blur-2xl -mr-16 -mt-16 group-hover:bg-soft-gold/10 transition-colors duration-500" />
                  
                  <div className="p-10 relative z-10">
                    <motion.div
                      className={`w-20 h-20 rounded-3xl bg-gradient-to-br ${category.color} flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 premium-shadow`}
                      whileHover={{ rotate: [0, -5, 5, 0] }}
                      transition={{ duration: 0.5 }}
                    >
                      <Icon className="w-10 h-10 text-white" strokeWidth={2} />
                    </motion.div>
                    
                    <h3 className="text-2xl font-bold text-royal-emerald mb-3 group-hover:text-royal-emerald/90 transition-colors">
                      {category.name}
                    </h3>
                    
                    <p className="text-royal-emerald/70 mb-6 leading-relaxed">
                      {category.description}
                    </p>
                    
                    <motion.div
                      className="flex items-center gap-2 text-royal-emerald font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      initial={{ x: -10 }}
                      whileHover={{ x: 0 }}
                    >
                      <span className="text-sm">Explore</span>
                      <ArrowRight className="w-4 h-4" />
                    </motion.div>
                  </div>
                  
                  {/* Shine Effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SmartCatalog;
