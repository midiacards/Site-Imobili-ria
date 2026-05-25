import { motion } from 'motion/react';
import { Maximize2, Bed, Car, ArrowRight } from 'lucide-react';
import { Property } from '../types';

export function PropertyCard({ property }: { property: Property }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group bg-white border border-outline-variant/30 rounded-xl overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-2"
    >
      <div className="relative overflow-hidden aspect-[4/3]">
        <img 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
          src={property.image} 
          alt={property.title}
        />
        {property.tag && (
          <span className="absolute top-4 left-4 bg-primary text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest shadow-lg">
            {property.tag}
          </span>
        )}
        <div className="absolute bottom-4 right-4 bg-primary-container text-white px-3 py-1 font-serif text-lg rounded shadow-lg">
          {property.price}
        </div>
      </div>
      
      <div className="p-6">
        <p className="text-[10px] text-primary font-bold tracking-widest uppercase mb-2">{property.location}</p>
        <h4 className="font-serif text-xl text-on-surface mb-4 line-clamp-2 min-h-[3.5rem]">{property.title}</h4>
        
        <div className="grid grid-cols-3 gap-4 border-y border-outline-variant py-4 mb-6">
          <div className="flex flex-col items-center">
            <Maximize2 className="w-5 h-5 text-primary mb-1 stroke-1" />
            <span className="text-[10px] font-bold uppercase">{property.specs.area}</span>
          </div>
          <div className="flex flex-col items-center">
            <Bed className="w-5 h-5 text-primary mb-1 stroke-1" />
            <span className="text-[10px] font-bold uppercase">{property.specs.beds}</span>
          </div>
          <div className="flex flex-col items-center">
            {property.specs.parking ? <Car className="w-5 h-5 text-primary mb-1 stroke-1" /> : <div className="w-5 h-5 mb-1 bg-primary/10 rounded-full" />}
            <span className="text-[10px] font-bold uppercase">{property.specs.parking || property.specs.baths}</span>
          </div>
        </div>
        
        <button className="w-full border-2 border-primary text-primary font-bold text-xs uppercase tracking-widest py-3 rounded-lg hover:bg-primary hover:text-white transition-all">
          VER DETALHES
        </button>
      </div>
    </motion.div>
  );
}

export default function FeaturedProperties() {
  const properties: Property[] = [
    {
      id: '1',
      title: 'Condomínio Ícone Planeta - Apartamento de Luxo',
      location: 'Jardim Faculdade, Sorocaba',
      address: '',
      price: 'R$ 2.790.000',
      tag: 'Lançamento',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB1he-aH2ecanWDPHiaFJPfoKfsjYq--FK_moDVOklMwazaY5_bRyKin9GlaNR1DHt6EIDtGZBNcX-F45A8Mh_oUqkD1kB_y3S1Z0N21kLk4JJCg7IS3nnpxLjcSa08hocp20spePL5VCJKu5vCakD8L798mjFU0cIHJRmB4s54cZ36xr2pQGreiMohstrSdvnPk-TJa21Vr3WC2xdGaf3HVbiaDC_2PYRlzkdezem_A33M-Uj_wyVlk9wm5ZlOClbq6Jy7u-zIh4iI',
      specs: { area: '151m²', beds: '3 Suítes', parking: '4 Vagas' }
    },
    {
      id: '2',
      title: 'Apartamento com 3 Dormitórios e Área Gourmet',
      location: 'Condomínio Atmo, Votorantim',
      address: '',
      price: 'R$ 1.140.000',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCtxzq42t5mPRXZ-M_DalyaZaNFwCiBEjbP59td6azN5inJIyGGzVqHelHr-Zo65U8ngCsj_sxIHmiCYLtgXXyiQrX0KWkv2jVMP3dAaAVHvd8WlszDiAi5PN71o2SYM7M2iWV9rGEGbJsNhIZelEQ3bVbsBNT_3ya7LqNySfibLn5O4HUcEt4cVKh7E_1KhF_EadZxEOJCR_Xn9kTeM8pEmVazxORQx6J8VqeIk7kLFlOAdyk_Lf_9R6XC6n65W2KqX3sOzl3gwiFb',
      specs: { area: '115m²', beds: '3 Quartos', parking: '3 Vagas' }
    },
    {
      id: '3',
      title: 'Apartamento Moderno no Alto do Campolim',
      location: 'Residencial Saint Rémy',
      address: '',
      price: 'R$ 930.000',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDfTVq5dy5Gf2A7RmwQgPVLILuBkyNVXOkURkkDvBbe0Qj-R3HZOq-wluzketsQ861WfSHqlekaKond07cdPju2T0VTPWp87GfKBrjfEu-DbMsks2ISSYnen3_RHuY8GfdZr9gegqmNEIOwNWzm6DiE6Q5YvNX-3cQHbANooFU6bmlvnTbLTxzPICc7oht-2Ush0__lvLWvJvjkacJRf5EtApFvt0OzEgcT6kA2_CvfrvxDuLxubMnOYWTZ9Zuepn8cC5bWLxdn2xLs',
      specs: { area: '96m²', beds: '3 Dorms', baths: '3 Banheiros' }
    },
    {
      id: '4',
      title: 'Penthhouse Exclusiva com Vista Panorâmica',
      location: 'Edifício Absoluto, Campolim',
      address: '',
      price: 'R$ 2.600.000',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBfYKQOl0Uvdy2GeB9yYZBw_3g6XG8p-fo-lFAC4VVikaGRfS6Q3nOkrzmeOEQJFf1Kr40bWwtEJlr7F5rLPt2enw-xKHXtsc7qb1ouZLIV4jLxklomtaV4J8CPhNGitt34G1YwTaoKiLPA2mSh8oHLqTN51jJDxNS8IM5VOvCJOMerK7kZSwR51KzIWzBNLamM-VPXVA4TDzB4CAZAEQbbWO-IOSMncRpClheOr5igZVVP_ZheuOz2VRDV7bDzOxJLpERuFe_BSeH5',
      specs: { area: '215m²', beds: '3 Suítes', parking: '5 Vagas' }
    }
  ];

  return (
    <section className="max-w-7xl mx-auto px-8 py-24">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
        <div>
          <h3 className="font-serif text-4xl text-primary">Imóveis em Destaque</h3>
          <div className="h-1 w-24 bg-primary-container mt-4"></div>
        </div>
        <motion.a 
          whileHover={{ x: 5 }}
          className="font-bold text-xs uppercase tracking-widest text-primary flex items-center gap-2" 
          href="#"
        >
          VER TODA A CARTEIRA <ArrowRight className="w-4 h-4" />
        </motion.a>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {properties.map(p => <PropertyCard key={p.id} property={p} />)}
      </div>
    </section>
  );
}
