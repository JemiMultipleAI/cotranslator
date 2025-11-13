import Image from "next/image";
import { ArrowRight, CheckCircle } from "lucide-react";

interface HeroSectionProps {
  highlights: readonly string[];
}

export function HeroSection({ highlights }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-red-50">
      <div className="absolute inset-0 bg-grid-pattern opacity-5" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-24 lg:py-32">
        <div className="flex flex-col items-center text-center gap-8">
          <div className="inline-flex items-center px-4 py-2 bg-blue-100 rounded-full text-blue-700 text-sm font-medium">
            <CheckCircle className="h-4 w-4 mr-2" />
            Trusted by 10,000+ users worldwide
          </div>
          <div className="space-y-6 md:space-y-8 max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-gray-900 leading-tight">
              Translate Instantly with a <span style={{ color: "#5798ff" }}>Screenshot</span>
            </h1>
            <p className="text-lg md:text-xl lg:text-2xl text-gray-600 leading-relaxed">
              Translate tables and text from any source format effortlessly. No more manual copying or complex file conversions.
            </p>
          </div>
          <div className="flex w-full flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              className="w-full sm:w-auto px-8 py-4 text-white font-semibold rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl text-lg hover-coral"
              style={{ backgroundColor: "#F2685C" }}
            >
              Try Now for Free
              <ArrowRight className="inline-block ml-2 h-5 w-5" />
            </button>
            <button className="w-full sm:w-auto px-8 py-4 border-2 border-gray-300 text-gray-700 font-semibold rounded-xl transition-all duration-200 text-lg hover-blue-border">
              Watch Demo
            </button>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-gray-500">
            {highlights.map((item) => (
              <div key={item} className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
