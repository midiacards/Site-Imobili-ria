import { motion } from 'motion/react';
import { MessageSquare, Mail, MessageCircle } from 'lucide-react';

export default function FAB() {
  return (
    <div className="fixed bottom-10 right-10 z-40 group">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileHover={{ opacity: 1, y: 0 }}
        className="absolute bottom-full right-0 mb-6 flex flex-col items-end gap-4 opacity-0 group-hover:opacity-100 transition-all pointer-events-none group-hover:pointer-events-auto"
      >
        <button className="bg-white text-primary p-4 rounded-full shadow-2xl border border-outline-variant hover:bg-primary hover:text-white transition-all">
          <Mail className="w-6 h-6" />
        </button>
        <button className="bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-all">
          <MessageCircle className="w-6 h-6 fill-current" />
        </button>
      </motion.div>
      
      <motion.button 
        whileHover={{ rotate: 12 }}
        whileTap={{ scale: 0.9 }}
        className="bg-primary-container text-white p-6 rounded-full shadow-[0_20px_50px_rgba(177,146,86,0.3)] hover:brightness-110 transition-all"
      >
        <MessageSquare className="w-8 h-8" />
      </motion.button>
    </div>
  );
}
