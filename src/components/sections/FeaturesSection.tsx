import { getIcon, type IconName } from "@/components/icons";
import { Section } from "@/components/common/Section";

interface FeaturesSectionProps {
  features: ReadonlyArray<{
    icon: string;
    title: string;
    description: string;
  }>;
}

export function FeaturesSection({ features }: FeaturesSectionProps) {
  return (
    <Section
      id="features"
      headline="Why Choose CoTranslator?"
      description="Powerful features designed to make translation effortless and accurate."
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {features.map((feature) => {
          const Icon = getIcon((feature.icon as IconName) ?? "camera");
          return (
            <div
              key={feature.title}
              className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 text-center"
            >
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-white mb-6 mx-auto" style={{ backgroundColor: "#5798ff" }}>
                <Icon className="h-8 w-8" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">{feature.title}</h3>
              <p className="text-gray-600 text-lg leading-relaxed">{feature.description}</p>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
