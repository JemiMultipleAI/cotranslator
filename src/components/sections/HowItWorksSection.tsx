import Image from "next/image";
import { Section } from "@/components/common/Section";

interface HowItWorksItem {
  step: string;
  title: string;
  description: string;
  image: string;
  caption: string;
  reversed?: boolean;
}

interface HowItWorksSectionProps {
  items: readonly HowItWorksItem[];
}

export function HowItWorksSection({ items }: HowItWorksSectionProps) {
  return (
    <section id="how-it-works" className="py-20 bg-gradient-to-br from-blue-50 to-red-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">How It Works</h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Translate with two simple actions, then explore rich formatting options that preserve your document flow.
          </p>
        </div>

        <div className="space-y-16 md:space-y-20">
          {items.map((section, index) => (
            <div
              key={section.step}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-10 items-center ${section.reversed ? "lg:flex-row-reverse" : ""}`}
            >
              <div className={`space-y-4 ${section.reversed ? "lg:order-2" : ""}`}>
                <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold bg-white text-gray-700 shadow">
                  <span className="mr-2 text-[#5798ff] font-bold">{section.step}</span>
                  Step
                </span>
                <h3 className="text-3xl font-bold text-gray-900">{section.title}</h3>
                <p className="text-lg text-gray-600 leading-relaxed">{section.description}</p>
                <p className="text-sm text-gray-500">{section.caption}</p>
              </div>
              <div
                className={`relative w-full overflow-hidden rounded-3xl border border-blue-100 shadow-xl bg-white ${
                  section.reversed ? "lg:order-1" : ""
                }`}
              >
                <Image
                  src={section.image}
                  alt={section.title}
                  width={960}
                  height={600}
                  className="w-full h-auto"
                  priority={index === 0}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
