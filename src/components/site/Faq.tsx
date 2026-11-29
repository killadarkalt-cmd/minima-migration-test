import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { DictKey } from "@/lib/dictionary";
import { useI18n } from "@/lib/i18n";

const ITEMS: [DictKey, DictKey][] = [
  ["faq.q1", "faq.a1"],
  ["faq.q2", "faq.a2"],
  ["faq.q3", "faq.a3"],
  ["faq.q4", "faq.a4"],
  ["faq.q5", "faq.a5"],
];

export function Faq() {
  const { t } = useI18n();
  return (
    <Accordion type="single" collapsible className="card-paper divide-y divide-border px-6">
      {ITEMS.map(([q, a]) => (
        <AccordionItem key={q} value={q} className="border-0">
          <AccordionTrigger className="py-5 text-start text-base font-medium hover:no-underline">
            {t(q)}
          </AccordionTrigger>
          <AccordionContent className="pb-5 text-[0.95rem] leading-relaxed text-muted-foreground">
            {t(a)}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
