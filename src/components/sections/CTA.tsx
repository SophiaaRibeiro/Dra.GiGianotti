import { ScrollReveal } from '../ui/ScrollReveal';

export function CTA() {
  return (
    <section id="contato" className="py-24 md:py-32 bg-primary relative overflow-hidden">
      {/* Soft radial glow — centro levemente mais claro */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(255,220,180,0.12) 0%, transparent 70%)' }}
      />
      {/* Linha horizontal decorativa sutil */}
      <div className="absolute top-0 left-0 right-0 h-[1px] pointer-events-none"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(255,220,180,0.3) 40%, rgba(255,220,180,0.3) 60%, transparent)' }}
      />
      <div className="absolute bottom-0 left-0 right-0 h-[1px] pointer-events-none"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(255,220,180,0.3) 40%, rgba(255,220,180,0.3) 60%, transparent)' }}
      />
      
      <div className="container mx-auto px-6 relative z-10">
        <ScrollReveal className="text-center max-w-3xl mx-auto text-primary-foreground">
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-serif mb-6 leading-tight">
            Comece sua Transformação Hoje
          </h2>
          <p className="text-lg md:text-xl text-primary-foreground/90 mb-10 font-sans font-light">
            Agende sua avaliação gratuita e dê o primeiro passo para a melhor versão de você.
          </p>
          
          <button className="bg-white text-primary hover:bg-background px-10 py-5 rounded-sm text-sm uppercase tracking-widest font-medium transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1 mb-8">
            Agendar Avaliação Gratuita
          </button>
          
          <div className="flex items-center justify-center gap-4 text-xs tracking-wider uppercase text-primary-foreground/80">
            <span>Sem compromisso</span>
            <span className="w-1 h-1 bg-primary-foreground/50 rounded-full"></span>
            <span>Avaliação gratuita</span>
            <span className="w-1 h-1 bg-primary-foreground/50 rounded-full"></span>
            <span>Atendimento humanizado</span>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
