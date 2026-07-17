import { ScrollReveal } from '../ui/ScrollReveal';
import { Sparkles, Syringe, Heart, Star, Droplet, Activity, Target, Zap, Clock, Shield } from 'lucide-react';

const treatments = [
  { icon: Syringe, name: 'Botox', desc: 'Aplicação de toxina botulínica para suavizar linhas de expressão e rugas, com resultados naturais e duradouros.', price: '800' },
  { icon: Droplet, name: 'Limpeza de Pele', desc: 'Limpeza profunda e revitalizante que remove impurezas, desobstrui poros e deixa a pele luminosa e suave.', price: '150' },
  { icon: Sparkles, name: 'Preenchimento Labial', desc: 'Volumização e definição labial com ácido hialurônico, realçando o contorno e a beleza dos lábios com naturalidade.', price: '1.200' },
  { icon: Star, name: 'Harmonização Facial', desc: 'Conjunto de procedimentos estéticos que equilibram as proporções do rosto para um resultado elegante e único.', price: '2.500' },
  { icon: Target, name: 'Peeling Químico', desc: 'Renovação celular com ácidos que tratam manchas, acne e sinais de envelhecimento com eficácia comprovada.', price: '300' },
  { icon: Activity, name: 'Microagulhamento', desc: 'Técnica de indução de colágeno que melhora a textura da pele, reduz cicatrizes e promove rejuvenescimento.', price: '450' },
];

export function Treatments() {
  return (
    <section id="tratamentos" className="py-24 md:py-32 bg-white">
      <div className="container mx-auto px-6">
        <ScrollReveal className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-sm uppercase tracking-widest text-secondary font-medium mb-4">Nossos Serviços</h2>
          <h3 className="text-3xl md:text-5xl font-serif text-foreground mb-6">Tratamentos <span className="italic text-primary">Exclusivos</span></h3>
          <p className="text-foreground/70">Protocolos personalizados desenvolvidos para realçar sua beleza natural com segurança e eficácia.</p>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {treatments.map((treatment, i) => (
            <ScrollReveal key={i} delay={i * 0.05}>
              <div className="group p-8 border border-border rounded-sm hover:border-primary/50 hover:shadow-xl transition-all duration-300 h-full flex flex-col bg-background">
                <div className="w-12 h-12 bg-accent/30 text-primary rounded-full flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <treatment.icon size={24} strokeWidth={1.5} />
                </div>
                <h4 className="text-xl font-serif text-foreground mb-3">{treatment.name}</h4>
                <p className="text-sm text-foreground/70 mb-6 flex-grow leading-relaxed">{treatment.desc}</p>
                <div className="pt-4 border-t border-border flex items-center justify-between mt-auto">
                  <span className="text-[10px] uppercase tracking-wider text-muted-foreground">A partir de</span>
                  <span className="font-serif text-lg text-primary">R$ {treatment.price}</span>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
