import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { Section } from "@/components/common/Section";

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQSectionProps {
  items: readonly FAQItem[];
}

export function FAQSection({ items }: FAQSectionProps) {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setExpandedIndex((prev) => (prev === index ? null : index));
  };

  return (
    <Section
      id="faq"
      headline="Frequently Asked Questions"
      description="Everything you need to know about CoTranslator."
    >
      <div className="space-y-4">
        {items.map((faq, index) => {
          const expanded = expandedIndex === index;
          return (
            <div key={faq.question} className="bg-gray-50 rounded-2xl border border-gray-200">
              <button
                onClick={() => toggle(index)}
                className="w-full px-6 sm:px-8 py-5 text-left flex items-center justify-between hover:bg-gray-100 transition-colors rounded-2xl"
              >
                <h3 className="text-base sm:text-lg font-semibold text-gray-900">{faq.question}</h3>
                {expanded ? (
                  <ChevronUp className="h-5 w-5 text-gray-500" />
                ) : (
                  <ChevronDown className="h-5 w-5 text-gray-500" />
                )}
              </button>
              {expanded && (
                <div className="px-6 sm:px-8 pb-6">
                  <p className="text-gray-600 leading-relaxed text-sm sm:text-base">{faq.answer}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </Section>
  );
}
