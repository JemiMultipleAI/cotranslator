import { useState } from "react";
import Image from "next/image";
import { CheckCircle } from "lucide-react";

interface OutputFormat {
  name: string;
  description: string;
  image: string;
}

interface OutputFormatsSectionProps {
  formats: readonly OutputFormat[];
}

export function OutputFormatsSection({ formats }: OutputFormatsSectionProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const active = formats[selectedIndex];

  return (
    <div className="bg-white rounded-3xl shadow-xl border border-blue-100 p-6 md:p-12">
      <div className="text-center mb-8 md:mb-12">
        <h3 className="text-3xl font-bold text-gray-900 mb-4">
          Easily switch between multiple output formats after one screenshot
        </h3>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Choose among different copy-ready output styles that match your editorial workflow.
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-3 mb-10">
        {formats.map((format, index) => (
          <button
            key={format.name}
            onClick={() => setSelectedIndex(index)}
            className={`px-5 py-2 rounded-full border transition-all duration-200 ${
              selectedIndex === index
                ? "bg-[#5798ff] text-white border-transparent shadow"
                : "border-gray-200 text-gray-700 hover:border-[#5798ff] hover:text-[#5798ff]"
            }`}
          >
            {format.name}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-8 items-center">
        <div className="relative overflow-hidden rounded-3xl border border-gray-200 bg-gray-50 shadow-inner">
          <Image src={active.image} alt={`${active.name} output preview`} width={720} height={420} className="w-full h-auto" />
          <div className="absolute top-4 right-4 px-4 py-1 text-sm font-semibold rounded-full bg-white/90 text-gray-700 shadow">
            Preview
          </div>
        </div>
        <div className="space-y-6 text-center lg:text-left">
          <div>
            <h4 className="text-2xl font-bold text-gray-900">{active.name} output</h4>
            <p className="text-base text-gray-600 mt-3 leading-relaxed">{active.description}</p>
          </div>
          <ul className="space-y-3 text-sm text-gray-600">
            <li className="flex items-start gap-2">
              <CheckCircle className="mt-1 h-4 w-4 text-[#5798ff]" />
              <span>Instantly ready to paste into your target document or CAT tool.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="mt-1 h-4 w-4 text-[#5798ff]" />
              <span>Consistent formatting helps you maintain brand and style guidelines.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="mt-1 h-4 w-4 text-[#5798ff]" />
              <span>Switch formats anytime after the screenshot—no need to reprocess.</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
