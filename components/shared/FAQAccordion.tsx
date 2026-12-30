import { HeadingDivider } from "@/components/shared/HeadingDivider";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { FAQItem } from "@/types";
import { FAQSchema } from "@/components/schema/FAQSchema";
import { GradientText } from "@/components/shared/GradientText";

export function FAQAccordion({ faqs, title = "Frequently Asked Questions" }: { faqs: FAQItem[]; title?: string }) {
  if (faqs.length === 0) return null;

  return (
    <section className="section" aria-labelledby="faq-heading">
      <div className="container-narrow">
        {title && (
          <>
          <h2 id="faq-heading" className="text-xl font-bold tracking-tight text-pretty md:text-balance md:text-3xl">
            {title.includes(" ") ? (
              <>
                {title.slice(0, title.lastIndexOf(" ") + 1)}
                <GradientText>{title.slice(title.lastIndexOf(" ") + 1)}</GradientText>
              </>
            ) : (
              <GradientText>{title}</GradientText>
            )}
          </h2>
          <HeadingDivider className="mt-3 justify-start" />
          </>
        )}
        <Accordion type="single" collapsible className="mt-6">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`faq-${index}`}>
              <AccordionTrigger>{faq.question}</AccordionTrigger>
              <AccordionContent>{faq.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
      <FAQSchema faqs={faqs} />
    </section>
  );
}
