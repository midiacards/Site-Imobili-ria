import { Phone, Share2, Globe, MessageCircle, Instagram, ChevronRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-primary text-white py-24">
      <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-3 gap-16">
        <div>
          <h2 className="font-serif text-4xl mb-10 italic font-bold">Avanza</h2>
          <p className="text-sm opacity-80 leading-relaxed mb-10">
            Av. Antonio Carlos Comitre, 1393, Sala 37<br />
            Parque Campolim - CEP 18047-620<br />
            Sorocaba - SP<br />
            Creci: 30.697-J
          </p>
          <div className="flex gap-4">
            <SocialButton icon={Phone} />
            <SocialButton icon={Share2} />
          </div>
        </div>
        
        <div>
          <h4 className="text-xs font-bold uppercase tracking-[0.2em] mb-10 pb-2 border-b border-white/20 inline-block">Informações</h4>
          <ul className="space-y-5">
            <FooterLink text="A Imobiliária" />
            <FooterLink text="Mapa de Localização" />
            <FooterLink text="Cadastre seu Imóvel" />
            <FooterLink text="Fale Conosco" />
          </ul>
        </div>
        
        <div>
          <h4 className="text-xs font-bold uppercase tracking-[0.2em] mb-10 pb-2 border-b border-white/20 inline-block">Redes Sociais</h4>
          <div className="flex items-center gap-6 mb-10">
            <Globe className="w-8 h-8 cursor-pointer hover:scale-110 transition-transform" />
            <MessageCircle className="w-8 h-8 cursor-pointer hover:scale-110 transition-transform" />
            <Instagram className="w-8 h-8 cursor-pointer hover:scale-110 transition-transform" />
          </div>
          <div className="p-8 bg-white/5 rounded-lg border border-white/10">
            <p className="text-[10px] uppercase font-bold tracking-widest mb-2 opacity-60">Contato Direto</p>
            <p className="font-semibold text-lg">atendimento@avanza.com.br</p>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-8 mt-24 pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-white/60 text-xs gap-6">
        <p>© 2024 Avanza Empreendimentos. Todos os direitos reservados.</p>
        <div className="flex gap-8">
          <a href="#" className="hover:text-white transition-colors">Privacidade</a>
          <a href="#" className="hover:text-white transition-colors">Termos</a>
          <a href="#" className="hover:text-white transition-colors">Cookies</a>
        </div>
      </div>
    </footer>
  );
}

function SocialButton({ icon: Icon }: { icon: any }) {
  return (
    <a href="#" className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center hover:bg-white hover:text-primary transition-colors">
      <Icon className="w-4 h-4" />
    </a>
  );
}

function FooterLink({ text }: { text: string }) {
  return (
    <li>
      <a href="#" className="text-sm text-white/80 hover:text-white transition-all flex items-center gap-2 group">
        <ChevronRight className="w-4 h-4 text-white/40 group-hover:text-white transition-colors" />
        {text}
      </a>
    </li>
  );
}
