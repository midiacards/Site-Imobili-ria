import { motion } from 'motion/react';

export default function CTA() {
  return (
    <section className="px-8 text-center py-24">
      <div className="max-w-3xl mx-auto">
        <motion.h3 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="font-serif text-4xl text-primary mb-8 italic"
        >
          Seu imóvel merece o melhor atendimento.
        </motion.h3>
        <p className="text-on-surface-variant mb-12 text-lg">
          Anuncie com quem entende do mercado imobiliário premium em Sorocaba. Oferecemos visibilidade, segurança e exclusividade.
        </p>
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-primary text-white text-xs font-bold uppercase tracking-widest px-12 py-5 rounded-lg hover:shadow-2xl transition-all shadow-xl"
        >
          CADASTRE SEU IMÓVEL AGORA
        </motion.button>
      </div>
    </section>
  );
}
