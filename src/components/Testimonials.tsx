import { motion } from 'motion/react';
import { Star } from 'lucide-react';
import { Testimonial } from '../types';

export default function Testimonials() {
  const testimonials: Testimonial[] = [
    {
      id: '1',
      name: 'Roberto Almeida',
      location: 'Parque Campolim, Sorocaba',
      content: '"O atendimento da Avanza superou todas as minhas expectativas. Encontrei exatamente o refúgio que buscava em Sorocaba com total discrição e profissionalismo."',
      rating: 5
    },
    {
      id: '2',
      name: 'Carla Vasconcellos',
      location: 'Fazenda Boa Vista, Itu',
      content: '"A curadoria de imóveis da Avanza é impecável. Cada detalhe foi pensado para proporcionar a melhor experiência de compra que já tive no mercado premium."',
      rating: 5
    },
    {
      id: '3',
      name: 'Ricardo Silveira',
      location: 'Ibiti Reserva, Sorocaba',
      content: '"Segurança e exclusividade são as palavras que definem. Vender meu imóvel de luxo com a Avanza foi um processo fluido e extremamente satisfatório."',
      rating: 5
    }
  ];

  return (
    <section className="bg-surface-container-low px-8 border-y border-outline-variant/20 py-24">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h3 className="font-serif text-4xl text-primary mb-4">Depoimentos</h3>
          <div className="h-1 w-24 bg-primary-container mx-auto mb-8"></div>
          <p className="text-on-surface-variant italic uppercase tracking-widest text-sm">A satisfação de quem encontrou sua exclusividade</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          {testimonials.map(t => (
            <motion.div 
              key={t.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex flex-col gap-6"
            >
              <div className="flex gap-1 text-primary-container">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-primary-container" />
                ))}
              </div>
              <p className="font-serif text-xl text-on-surface italic leading-relaxed h-[150px] overflow-hidden">
                {t.content}
              </p>
              <div>
                <p className="font-bold text-primary">{t.name}</p>
                <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">{t.location}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
