import { ScrollReveal } from '../ui/ScrollReveal';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: 'Como funciona a avaliação?',
    a: 'A avaliação é gratuita e individualizada. Nossa especialista analisa suas necessidades, explica os procedimentos indicados e elabora um plano de tratamento personalizado, sem compromisso.'
  },
  {
    q: 'Os procedimentos são seguros?',
    a: 'Sim. Todos os procedimentos são realizados por profissionais qualificados, utilizando equipamentos certificados pela ANVISA e produtos de alta qualidade. Sua segurança é nossa prioridade.'
  },
  {
    q: 'Quanto tempo dura cada sessão?',
    a: 'O tempo varia conforme o tratamento. Limpezas e peelings duram aproximadamente 60 minutos, enquanto procedimentos como harmonização facial podem levar até 2 horas. Informamos o tempo exato no agendamento.'
  },
  {
    q: 'Quais formas de pagamento são aceitas?',
    a: 'Aceitamos cartões de crédito (em até 12x sem juros), débito, Pix e dinheiro. Trabalhamos com os principais convênios estéticos e oferecemos condições especiais para pacotes de tratamento.'
  },
  {
    q: 'É necessário agendar?',
    a: 'Sim, recomendamos agendamento prévio para garantir o horário ideal para você. Atendemos também por ordem de chegada, sujeito à disponibilidade. Agende pelo WhatsApp ou pelo formulário do site.'
  }
];

export function FAQ() {
  return (
    <section className="py-24 bg-white border-y border-border/50">
      <div className="container mx-auto px-6 max-w-3xl">
        <ScrollReveal className="text-center mb-12">
          <h3 className="text-3xl md:text-4xl font-serif text-foreground mb-4">Dúvidas <span className="italic text-primary">Frequentes</span></h3>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="border-b border-border py-2">
                <AccordionTrigger className="text-left font-serif text-xl text-foreground hover:text-primary transition-colors hover:no-underline">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-foreground/70 text-base leading-relaxed pt-2 pb-6">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </ScrollReveal>
      </div>
    </section>
  );
}
