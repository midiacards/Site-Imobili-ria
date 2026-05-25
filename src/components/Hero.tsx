import { Search } from 'lucide-react';
import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section className="relative h-[550px] min-h-[500px] overflow-hidden flex items-center justify-center">
      <div className="absolute inset-0 z-0">
        <img 
          className="w-full h-full object-cover brightness-75" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuC4DeLgZKrvDQwrqG1RKnD74niFA8no_u7qwVRpaF1oFqYNiIhcpBpnJ94FG5jlb7MLjpqVgTv9E5Ze0y9z0jf4JgqiSmi2j923Ok8KTNQAFXLrpq-bhM2nCkffOSkc6B6scB_OWKI94fJBOFkyKw77jXyKIR_T8qv6wh514c5ftNRh4Hv8luNG7Y1oJTwXMBm4XmHzkAjx5TR4pZRPRJBwIzdC1OwEuG0WxC_Ddvq7OdcqDG5cNWnSxY4Q2SK43VEBUK6Gi72_h-Ax"
          alt="Luxury House"
        />
        <div className="absolute inset-0 hero-gradient"></div>
      </div>
      
      <div className="relative z-10 text-center max-w-4xl px-8">
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="font-serif text-3xl md:text-4xl text-white mb-12 italic leading-relaxed"
        >
          Exclusividade e sofisticação em cada detalhe de Sorocaba e região.
        </motion.p>
      </div>
    </section>
  );
}

export function PropertyFilter() {
  return (
    <section className="bg-surface py-4 relative -mt-20 z-20">
      <div className="max-w-7xl mx-auto px-8">
        <div className="bg-white p-8 rounded-xl shadow-2xl border border-outline-variant/30">
          <div className="flex flex-col lg:flex-row items-end gap-6 w-full">
            <FilterSelect label="Finalidade" options={["Comprar", "Alugar"]} />
            <FilterSelect label="Tipo de Imóvel" options={["Todos os tipos", "Apartamento", "Casa de Condomínio", "Terreno"]} />
            <FilterSelect label="Localização" options={["Todas as Cidades", "Sorocaba", "Votorantim", "Itu"]} />
            
            <div className="flex flex-col flex-1 w-full lg:w-auto">
              <label className="text-[10px] text-primary font-bold uppercase tracking-wider mb-2">Faixa de Preço</label>
              <div className="flex gap-2">
                <input 
                  className="w-1/2 bg-transparent border-b border-outline-variant focus:border-primary-container focus:ring-0 outline-none py-1.5 text-sm" 
                  placeholder="Min" 
                  type="text" 
                />
                <input 
                  className="w-1/2 bg-transparent border-b border-outline-variant focus:border-primary-container focus:ring-0 outline-none py-1.5 text-sm" 
                  placeholder="Max" 
                  type="text" 
                />
              </div>
            </div>
            
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-primary-container text-white px-10 py-3.5 rounded-lg flex items-center justify-center gap-2 hover:brightness-110 transition-all shadow-md w-full lg:w-auto h-[46px]"
            >
              <Search className="w-5 h-5" />
              <span className="font-bold text-xs tracking-widest">BUSCAR</span>
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}

function FilterSelect({ label, options }: { label: string; options: string[] }) {
  return (
    <div className="flex flex-col flex-1 w-full lg:w-auto">
      <label className="text-[10px] text-primary font-bold uppercase tracking-wider mb-2">{label}</label>
      <div className="relative">
        <select className="w-full bg-transparent border-b border-outline-variant focus:border-primary-container focus:ring-0 outline-none py-1.5 text-sm appearance-none cursor-pointer pr-8 uppercase tracking-tighter">
          {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
        </select>
        <div className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none">
           <svg className="w-4 h-4 text-outline" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
        </div>
      </div>
    </div>
  );
}
