import { motion } from 'framer-motion';
import { Clock, CheckCircle2, XCircle } from 'lucide-react';
import { getStoreStatus } from '../utils/storeStatus';
import { useState, useEffect } from 'react';

const StoreStatus = () => {
  const [status, setStatus] = useState(getStoreStatus());

  useEffect(() => {
    const interval = setInterval(() => {
      setStatus(getStoreStatus());
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="glassmorphism rounded-xl px-3 py-2 border border-soft-gold/20 flex items-center gap-2.5 flex-shrink-0"
      title={status.messageFull}
    >
      <motion.div 
        className={`p-1 rounded-lg flex-shrink-0 ${status.isOpen ? 'bg-green-500/20' : 'bg-red-500/20'}`}
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        {status.isOpen ? (
          <CheckCircle2 className="w-3.5 h-3.5 text-green-600" strokeWidth={2.5} />
        ) : (
          <XCircle className="w-3.5 h-3.5 text-red-600" strokeWidth={2.5} />
        )}
      </motion.div>
      
      <div className="flex items-center gap-1.5 flex-shrink-0">
        <Clock className="w-3 h-3 text-royal-emerald/60 flex-shrink-0" />
        <p className={`text-xs sm:text-sm font-semibold ${status.isOpen ? 'text-green-700' : 'text-red-700'} whitespace-nowrap`}>
          {status.message}
        </p>
      </div>
    </motion.div>
  );
};

export default StoreStatus;
