import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FAQ } from "./content";
import { useOffer } from "./offer-context";
import { Reveal } from "./reveal";
import { Section, SectionHeading } from "./section";

export function Faq() {
  const { expired } = useOffer();

  return (
    <Section>
      <SectionHeading eyebrow="Dúvidas" title="Perguntas frequentes" />

      <Reveal className="mx-auto mt-10 max-w-3xl">
        <Accordion type="single" collapsible className="flex flex-col gap-3">
          {FAQ.map((item) => (
            <AccordionItem
              key={item.question}
              value={item.question}
              className="rounded-2xl border-b-0 bg-card px-5 shadow-soft sm:px-6"
            >
              <AccordionTrigger className="min-h-14 gap-4 py-4 font-display text-base font-bold hover:no-underline sm:text-lg">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="text-base leading-relaxed text-muted-foreground">
                {expired && item.answerAfterLaunch ? item.answerAfterLaunch : item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Reveal>
    </Section>
  );
}
