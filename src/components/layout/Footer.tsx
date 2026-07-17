import { Instagram } from 'lucide-react';
import { SiWhatsapp } from 'react-icons/si';

const INSTAGRAM = 'https://www.instagram.com/dra.giigianotti?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==';
const WHATSAPP = 'https://wa.me/13978236257';

export function Footer() {
  return (
    <footer className="bg-zinc-900 text-white pt-20 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16 border-b border-zinc-800 pb-16">
          <div className="col-span-1 md:col-span-2">
            <a href="#" className="inline-block mb-6">
              <span className="font-serif text-2xl text-primary font-medium tracking-wide block">Dra. Giovanna Gianotti</span>
              <span className="font-sans text-[0.65rem] tracking-widest text-zinc-400 uppercase">Estética & Bem-Estar</span>
            </a>
            <p className="text-zinc-400 text-sm max-w-sm mb-8 leading-relaxed">
              Tratamentos estéticos de excelência para quem valoriza resultados reais e atendimento humanizado. A beleza que transforma, o cuidado que inspira.
            </p>
            <div className="flex gap-4">
              <a href={INSTAGRAM} target="_blank" rel="noreferrer"
                className="w-10 h-10 rounded-full border border-zinc-700 flex items-center justify-center text-zinc-400 hover:text-primary hover:border-primary transition-colors">
                <Instagram size={18} />
              </a>
              <a href={WHATSAPP} target="_blank" rel="noreferrer"
                className="w-10 h-10 rounded-full border border-zinc-700 flex items-center justify-center text-zinc-400 hover:text-primary hover:border-primary transition-colors">
                <SiWhatsapp size={18} />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-serif text-lg mb-6 text-zinc-200">Links Rápidos</h4>
            <ul className="space-y-4">
              <li><a href="#sobre" className="text-sm text-zinc-400 hover:text-primary transition-colors">Sobre</a></li>
              <li><a href="#tratamentos" className="text-sm text-zinc-400 hover:text-primary transition-colors">Tratamentos</a></li>
              <li><a href="#resultados" className="text-sm text-zinc-400 hover:text-primary transition-colors">Antes e Depois</a></li>
              <li><a href="#depoimentos" className="text-sm text-zinc-400 hover:text-primary transition-colors">Depoimentos</a></li>
              <li><a href="#faq" className="text-sm text-zinc-400 hover:text-primary transition-colors">FAQ</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-serif text-lg mb-6 text-zinc-200">Contato</h4>
            <ul className="space-y-4">
              <li className="text-sm text-zinc-400">The Blue Shopping<br />Av. Senador Feijó, 686 — Conj 1234<br />Vila Matias, Santos - SP</li>
              <li>
                <a href={INSTAGRAM} target="_blank" rel="noreferrer"
                  className="text-sm text-zinc-400 hover:text-primary transition-colors flex items-center gap-2">
                  <Instagram size={14} /> @dra.giigianotti
                </a>
              </li>
              <li>
                <a href={WHATSAPP} target="_blank" rel="noreferrer"
                  className="text-sm text-zinc-400 hover:text-primary transition-colors flex items-center gap-2">
                  <SiWhatsapp size={14} /> WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>© 2025 Dra. Giovanna Gianotti — Estética & Bem-Estar. Todos os direitos reservados.</p>
          <p>Design por Replit Agent</p>
        </div>
      </div>
    </footer>
  );
}
