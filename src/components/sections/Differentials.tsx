import { ScrollReveal } from '../ui/ScrollReveal';
import { UserCheck, Stethoscope, Medal, Thermometer, ClipboardCheck, Award, Clock, MapPin } from 'lucide-react';

const differentials = [
  { icon: UserCheck, title: 'Atendimento personalizado' },
  { icon: Stethoscope, title: 'Equipamentos modernos' },
  { icon: Medal, title: 'Profissionais especializados' },
  { icon: Thermometer, title: 'Ambiente climatizado' },
  { icon: ClipboardCheck, title: 'Avaliação personalizada' },
  { icon: Award, title: 'Produtos certificados' },
  { icon: Clock, title: 'Horários flexíveis' },
  { icon: MapPin, title: 'Excelente localização' },
];

export function Differentials() {
  return (
    <section className="py-24 bg-white border-y border-border/50">
      <div className="container mx-auto px-6">
        <ScrollReveal className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif text-foreground">Por que escolher a <span className="italic text-primary">Dra. Giovanna?</span></h2>
        </ScrollReveal>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-12">
          {differentials.map((item, i) => (
            <ScrollReveal key={i} delay={i * 0.05} direction="up" className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full border border-primary/20 flex items-center justify-center mb-4 text-primary bg-primary/5">
                <item.icon size={24} strokeWidth={1} />
              </div>
              <h4 className="text-sm font-medium text-foreground">{item.title}</h4>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
