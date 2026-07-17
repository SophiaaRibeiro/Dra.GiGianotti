import { ScrollReveal } from '../ui/ScrollReveal';
import { MapPin, Clock, Instagram } from 'lucide-react';
import { SiWhatsapp } from 'react-icons/si';

const INSTAGRAM = 'https://www.instagram.com/dra.giigianotti?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==';
const WHATSAPP = 'https://wa.me/13978236257';

export function Location() {
  return (
    <section className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <ScrollReveal>
              <h2 className="text-sm uppercase tracking-widest text-secondary font-medium mb-4">Localização</h2>
              <h3 className="text-3xl md:text-5xl font-serif text-foreground mb-8">Onde a <span className="italic text-primary">beleza</span> acontece</h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-accent/30 text-primary rounded-full flex items-center justify-center shrink-0">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <h4 className="font-serif text-xl mb-1">Endereço</h4>
                    <p className="text-foreground/70 text-sm">
                      The Blue Shopping<br />
                      Av. Senador Feijó, 686 — Conj 1234<br />
                      Vila Matias, Santos - SP<br />
                      CEP 11015-504
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-accent/30 text-primary rounded-full flex items-center justify-center shrink-0">
                    <Instagram size={20} />
                  </div>
                  <div>
                    <h4 className="font-serif text-xl mb-1">Instagram</h4>
                    <a href={INSTAGRAM} target="_blank" rel="noreferrer"
                      className="text-primary text-sm hover:underline underline-offset-4 transition-all">
                      @dra.giigianotti
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-accent/30 text-primary rounded-full flex items-center justify-center shrink-0">
                    <SiWhatsapp size={20} />
                  </div>
                  <div>
                    <h4 className="font-serif text-xl mb-1">WhatsApp</h4>
                    <a href={WHATSAPP} target="_blank" rel="noreferrer"
                      className="text-primary text-sm hover:underline underline-offset-4 transition-all">
                      Agendar pelo WhatsApp
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-accent/30 text-primary rounded-full flex items-center justify-center shrink-0">
                    <Clock size={20} />
                  </div>
                  <div>
                    <h4 className="font-serif text-xl mb-1">Horário de Funcionamento</h4>
                    <p className="text-foreground/70 text-sm">Seg–Sex: 09:00–19:00<br />Sáb: 09:00–14:00<br />Dom: Fechado</p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>

          <div className="relative h-[400px] md:h-[500px]">
            <ScrollReveal direction="left" className="w-full h-full">
              <div className="w-full h-full rounded-sm bg-accent/20 border border-primary/20 flex items-center justify-center relative overflow-hidden shadow-lg">
                {/* Decorative map lines */}
                <div className="absolute inset-0 opacity-20" 
                  style={{
                    backgroundImage: 'radial-gradient(#6F4E37 1px, transparent 1px)',
                    backgroundSize: '20px 20px'
                  }}
                ></div>
                <div className="absolute top-1/3 left-1/4 w-32 h-[1px] bg-primary/40 rotate-45"></div>
                <div className="absolute bottom-1/3 right-1/4 w-48 h-[1px] bg-primary/40 -rotate-12"></div>
                
                {/* Map Pin UI */}
                <div className="relative z-10 flex flex-col items-center animate-bounce duration-3000">
                  <div className="bg-white px-4 py-2 rounded-sm shadow-md mb-2 border border-border">
                    <span className="font-serif text-primary font-medium">Dra. Giovanna Gianotti</span>
                  </div>
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-primary-foreground shadow-lg shadow-primary/30">
                    <MapPin size={24} fill="currentColor" className="text-primary-foreground" />
                  </div>
                  <div className="w-4 h-1 bg-black/10 rounded-full mt-2 blur-sm"></div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
