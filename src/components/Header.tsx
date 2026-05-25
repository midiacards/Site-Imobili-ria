import { motion } from 'motion/react';
import { Phone, LogIn } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-background border-b border-outline-variant sticky top-0 z-50 transition-all duration-300 py-4 shadow-sm">
      <div className="flex flex-col md:flex-row justify-between items-center w-full px-8 max-w-7xl mx-auto">
        <div className="flex items-center gap-4">
          <h1 className="font-serif text-4xl text-primary italic tracking-tight font-bold">Avanza</h1>
          <span className="hidden lg:block h-8 w-px bg-outline-variant"></span>
          <div className="hidden lg:flex items-center gap-2 text-primary font-bold">
            <Phone className="w-4 h-4" />
            <span className="font-sans text-xs tracking-widest">|15| 99107-8270</span>
          </div>
        </div>
        
        <nav className="hidden md:flex items-center gap-8">
          <a href="#" className="text-primary border-b-2 border-primary pb-1 font-bold text-xs uppercase tracking-widest">Inicial</a>
          <a href="#" className="text-secondary hover:text-primary transition-colors text-xs uppercase tracking-widest">Venda</a>
          <a href="#" className="text-secondary hover:text-primary transition-colors text-xs uppercase tracking-widest">Cadastre seu Imóvel</a>
          <a href="#" className="text-secondary hover:text-primary transition-colors text-xs uppercase tracking-widest">Informações</a>
        </nav>
        
        <div className="flex items-center gap-4 mt-4 md:mt-0">
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="bg-primary text-on-primary text-xs font-bold uppercase tracking-widest px-6 py-2.5 rounded-lg hover:opacity-90 shadow-md flex items-center gap-2"
          >
            <LogIn className="w-4 h-4" />
            Área do Cliente
          </motion.button>
        </div>
      </div>
    </header>
  );
}
