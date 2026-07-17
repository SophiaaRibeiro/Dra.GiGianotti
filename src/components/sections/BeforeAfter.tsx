import { ScrollReveal } from '../ui/ScrollReveal';

const results = [
  { img: '/transform-1.png', label: 'Preenchimento Labial' },
  { img: '/transform-2.png', label: 'Preenchimento Labial' },
  { img: '/transform-3.png', label: 'Harmonização Orofacial' },
];

export function BeforeAfter() {
  return (
    <section id="resultados" className="py-24 md:py-32 bg-accent/10">
      <div className="container mx-auto px-6">
        <ScrollReveal className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-sm uppercase tracking-widest text-secondary font-medium mb-4">Transformações</h2>
          <h3 className="text-3xl md:text-5xl font-serif text-foreground mb-6">Resultados que <span className="italic text-primary">Falam por Si</span></h3>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-8">
          {results.map((res, i) => (
            <ScrollReveal key={i} delay={i * 0.1}>
              <div className="group overflow-hidden rounded-sm relative aspect-[4/5] bg-muted shadow-md">
                <img 
                  src={res.img} 
                  alt={res.label} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                  <p className="text-white font-serif text-xl tracking-wide">{res.label}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
        
        <ScrollReveal className="mt-12 text-center">
          <p className="text-[10px] text-muted-foreground uppercase tracking-wider">* Resultados individuais podem variar de acordo com cada paciente.</p>
        </ScrollReveal>
      </div>
    </section>
  );
}
