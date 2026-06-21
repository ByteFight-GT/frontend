"use client";

import { 
  GenericPage,
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components";

import faqData from "@/content/faq.json";

export default function FAQPage() {
  return (
    <GenericPage
      variant="thin"
      titleEle="Frequently Asked Questions"
      subtitleEle="Find answers to common questions about ByteFight"
    >
      <div className="my-6">
        <Accordion type="single" collapsible className="w-full">
          {faqData.faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="text-left">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </GenericPage>
  );
}
