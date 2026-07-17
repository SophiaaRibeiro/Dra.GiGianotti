import { ScrollReveal } from '../ui/ScrollReveal';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Priscila Mendonça',
    age: 47,
    initial: 'P',
    text: 'Fiz preenchimento labial e o resultado superou todas as expectativas. Natural, elegante e exatamente o que eu queria. Atendimento incrível da Dra. Giovanna!',
  },
  {
    name: 'Nathalia Sampaio',
    age: 33,
    initial: 'N',
    text: 'Fiz preenchimento labial e o resultado ficou incrível — natural e perfeito para o meu rosto. A atenção e cuidado em cada detalhe fazem toda a diferença.',
  },
  {
    name: 'Beatriz Calazans',
    age: 24,
    initial: 'B',
    text: 'Fiz preenchimento labial e estou apaixonada no resultado. A Dra. Giovanna é extremamente cuidadosa e o atendimento é muito humanizado. Super recomendo!',
  },
];

export function Testimonials() {
  return (
    <section id="depoimentos" className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6">
        <ScrollReveal className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-sm uppercase tracking-widest text-secondary font-medium mb-4">Depoimentos</h2>
          <h3 className="text-3xl md:text-5xl font-serif text-foreground mb-6">A experiência <span className="italic text-primary">Giovanna Gianotti</span></h3>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <ScrollReveal key={i} delay={i * 0.1}>
              <div className="bg-white p-8 rounded-sm shadow-sm border border-border flex flex-col h-full">
                <div className="flex gap-1 text-primary mb-4">
                  {[...Array(5)].map((_, idx) => (
                    <Star key={idx} size={14} fill="currentColor" stroke="none" />
                  ))}
                </div>
                <p className="text-foreground/80 italic font-serif text-lg leading-relaxed mb-6 flex-grow">
                  "{t.text}"
                </p>
                <div className="mt-auto pt-4 border-t border-border/50 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-accent/50 border border-primary/20 flex items-center justify-center shrink-0">
                    <span className="font-serif text-primary font-medium text-sm">{t.initial}</span>
                  </div>
                  <div>
                    <p className="font-medium text-sm text-foreground">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.age} anos</p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
