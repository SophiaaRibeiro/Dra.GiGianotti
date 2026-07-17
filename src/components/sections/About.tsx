import { ScrollReveal } from '../ui/ScrollReveal';
import giovanna from '@assets/image_1784303572247.png';

export function About() {
  return (
    <section id="sobre" className="py-24 md:py-32 bg-background overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1 relative">
            <ScrollReveal direction="right">
              <div className="relative aspect-[3/4] max-w-md mx-auto">
                <div className="absolute inset-0 bg-primary/20 -translate-x-4 translate-y-4 rounded-sm"></div>
                <img 
                  src={giovanna} 
                  alt="Dra. Giovanna Gianotti" 
                  className="relative z-10 w-full h-full object-cover object-top rounded-sm shadow-xl"
                />
              </div>
            </ScrollReveal>
          </div>
          
          <div className="order-1 md:order-2">
            <ScrollReveal>
              <h2 className="text-sm uppercase tracking-widest text-secondary font-medium mb-4">Nossa História</h2>
              <h3 className="text-3xl md:text-5xl font-serif text-foreground mb-6">
                Dra. Giovanna <span className="italic text-primary">Gianotti</span>
              </h3>
              
              <div className="space-y-4 text-foreground/70 font-sans leading-relaxed">
                <p>
                  Cirurgiã Dentista (CROSP 176630) com especialização em Harmonização Orofacial, 
                  a Dra. Giovanna Gianotti alia sua formação em Biomedicina a um olhar apurado 
                  para a estética e o bem-estar de cada paciente.
                </p>
                <p>
                  Em apenas 2 anos de trajetória, construiu uma reputação baseada em resultados 
                  naturais, atendimento humanizado e total compromisso com a segurança — porque 
                  acredita que a beleza começa quando você se sente verdadeiramente cuidada.
                </p>
              </div>

              {/* Credentials */}
              <div className="mt-8 space-y-2">
                <div className="flex items-center gap-3 text-sm text-foreground/80">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary inline-block shrink-0"></span>
                  Cirurgiã Dentista — CROSP 176630
                </div>
                <div className="flex items-center gap-3 text-sm text-foreground/80">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary inline-block shrink-0"></span>
                  Especialização em Harmonização Orofacial
                </div>
                <div className="flex items-center gap-3 text-sm text-foreground/80">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary inline-block shrink-0"></span>
                  Graduanda em Biomedicina
                </div>
                <div className="flex items-center gap-3 text-sm text-foreground/80">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary inline-block shrink-0"></span>
                  contatogiigianotti@gmail.com
                </div>
              </div>

              <div className="mt-10 grid grid-cols-2 gap-8 border-t border-border pt-10">
                <div>
                  <h4 className="text-4xl font-serif text-primary mb-2">2</h4>
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Anos de experiência</p>
                </div>
                <div>
                  <h4 className="text-4xl font-serif text-primary mb-2">300+</h4>
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Clientes atendidos</p>
                </div>
                <div>
                  <h4 className="text-4xl font-serif text-primary mb-2">98%</h4>
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground">De satisfação</p>
                </div>
                <div>
                  <h4 className="text-4xl font-serif text-primary mb-2">15+</h4>
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Tratamentos Especializados</p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
