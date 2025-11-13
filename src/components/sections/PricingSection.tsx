import { Fragment } from "react";
import { CheckCircle } from "lucide-react";
import type { Plan, PlanSection, PlanKey } from "@/types/pricing";

interface PricingSectionProps {
  plans: readonly Plan[];
  sections: readonly PlanSection[];
}

export function PricingSection({ plans, sections }: PricingSectionProps) {
  return (
    <section id="pricing" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Simple, Transparent Pricing</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Choose the plan that fits your workflow. Start free, scale when you’re ready.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-3xl border bg-white p-8 shadow-sm transition-all duration-300 ${
                plan.popular ? "border-[#F2685C] shadow-lg scale-[1.01]" : "border-gray-200 hover:-translate-y-1"
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-[#F2685C] px-4 py-1 text-xs font-semibold uppercase tracking-wide text-white shadow">
                  Most popular
                </span>
              )}
              <div className="space-y-4">
                <span className="inline-flex items-center rounded-full bg-[#5798ff]/10 px-4 py-1 text-xs font-semibold uppercase tracking-wide text-[#5798ff]">
                  {plan.highlight}
                </span>
                <h3 className="text-2xl font-bold text-gray-900">{plan.name}</h3>
                <p className="text-sm text-gray-500">{plan.period}</p>
                <div className="flex items-baseline gap-2">
                  <p className="text-4xl font-bold text-gray-900">{plan.price}</p>
                </div>
                <p className="text-sm text-gray-600">{plan.usage}</p>
              </div>
              <button
                className={`mt-6 w-full rounded-xl py-3 font-semibold transition-all duration-200 ${
                  plan.popular
                    ? "text-white shadow-lg hover:shadow-xl hover-coral"
                    : "bg-gray-100 text-gray-900 hover:bg-gray-200"
                }`}
                style={plan.popular ? { backgroundColor: "#F2685C" } : {}}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>

        <div className="md:hidden space-y-6">
          {plans.map((plan) => (
            <div key={`${plan.name}-mobile`} className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
              <div className="flex flex-col gap-2 mb-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-semibold text-gray-900">{plan.name}</h3>
                  <span className="text-sm font-semibold text-gray-500">{plan.price}</span>
                </div>
                <p className="text-xs uppercase tracking-wide text-gray-500">{plan.period}</p>
                <p className="text-sm text-gray-600">{plan.usage}</p>
              </div>
              <div className="space-y-5">
                {sections.map((section) => (
                  <div key={`${plan.name}-${section.title}`} className="space-y-2">
                    <h4 className="text-xs font-semibold uppercase tracking-wide text-gray-500">{section.title}</h4>
                    <ul className="space-y-2 text-sm text-gray-700">
                      {section.rows.map((row) => {
                        const planKey = plan.key as PlanKey;
                        const value = row.values[planKey];
                        if (row.type === "text") {
                          return (
                            <li key={`${plan.name}-${section.title}-${row.label || "text"}`}>{value as string}</li>
                          );
                        }
                        if (row.type === "quota") {
                          const suffix = row.suffix?.[planKey] ?? "";
                          return (
                            <li key={`${plan.name}-${section.title}-${row.label}`} className="flex items-center gap-2">
                              <span className="text-sm font-semibold text-gray-900">{value as string}</span>
                              {suffix && <span className="text-xs uppercase tracking-wide text-gray-500">{suffix}</span>}
                            </li>
                          );
                        }
                        if (row.type === "list") {
                          const items = value as string[];
                          return (
                            <li key={`${plan.name}-${section.title}-${row.label}`}>
                              <ul className="list-disc list-inside space-y-1">
                                {items.map((item) => (
                                  <li key={`${plan.name}-${row.label}-${item}`}>{item}</li>
                                ))}
                              </ul>
                            </li>
                          );
                        }
                        const included = value === true;
                        return (
                          <li key={`${plan.name}-${section.title}-${row.label}`} className="flex items-center gap-2">
                            <span
                              className={`inline-flex h-7 w-7 items-center justify-center rounded-full border ${
                                included
                                  ? "border-green-500 bg-green-50 text-green-600"
                                  : "border-gray-300 bg-white text-gray-300"
                              }`}
                            >
                              {included ? <CheckCircle className="h-4 w-4" /> : "—"}
                            </span>
                            <span>{row.label}</span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="hidden md:block overflow-x-auto">
          <table className="min-w-full table-fixed border-separate border-spacing-0 rounded-3xl shadow-xl border border-blue-100">
            <thead>
              <tr className="bg-slate-50">
                <th className="sticky left-0 z-10 bg-slate-50 py-5 pl-6 pr-4 text-xs font-semibold uppercase tracking-wide text-gray-500 text-left md:pl-10">
                  Feature
                </th>
                {plans.map((plan) => (
                  <th
                    key={`${plan.name}-heading`}
                    className="py-5 px-4 text-xs font-semibold uppercase tracking-wide text-gray-500 text-center"
                  >
                    {plan.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="text-sm text-gray-700">
              {sections.map((section) => (
                <Fragment key={section.title}>
                  <tr className="bg-slate-100/70">
                    <td
                      colSpan={plans.length + 1}
                      className="py-3 pl-6 pr-4 text-xs font-semibold uppercase tracking-wide text-gray-500 md:pl-10"
                    >
                      {section.title}
                    </td>
                  </tr>
                  {section.rows.map((row) => (
                    <tr key={`${section.title}-${row.label || "text"}`} className="border-b border-gray-200 bg-white last:border-b-0">
                      <th className="sticky left-0 z-10 bg-white py-4 pl-6 pr-4 text-sm font-semibold text-gray-700 text-left md:pl-10">
                        {row.label || section.title}
                      </th>
                      {plans.map((plan) => {
                        const planKey = plan.key as PlanKey;
                        const value = row.values[planKey];
                        if (row.type === "text") {
                          return (
                            <td key={`${plan.name}-${section.title}-${row.label}`} className="py-4 px-4 align-top text-sm text-gray-600">
                              {value as string}
                            </td>
                          );
                        }
                        if (row.type === "quota") {
                          const suffix = row.suffix?.[planKey] ?? "";
                          return (
                            <td key={`${plan.name}-${section.title}-${row.label}`} className="py-4 px-4">
                              <div className="flex items-center justify-center space-x-2">
                                <span className="text-lg font-semibold text-gray-900">{value as string}</span>
                                {suffix && <span className="text-xs uppercase tracking-wide text-gray-500">{suffix}</span>}
                              </div>
                            </td>
                          );
                        }
                        if (row.type === "list") {
                          const items = value as string[];
                          return (
                            <td key={`${plan.name}-${section.title}-${row.label}`} className="py-4 px-4 align-top text-sm text-gray-600">
                              <ul className="list-disc list-inside space-y-1 text-left">
                                {items.map((item) => (
                                  <li key={`${plan.name}-${row.label}-${item}`} className="leading-relaxed">
                                    {item}
                                  </li>
                                ))}
                              </ul>
                            </td>
                          );
                        }
                        const included = value === true;
                        return (
                          <td key={`${plan.name}-${section.title}-${row.label}`} className="py-4 px-4">
                            <div className="flex items-center justify-center">
                              <span
                                className={`inline-flex h-8 w-8 items-center justify-center rounded-full border ${
                                  included
                                    ? "border-green-500 bg-green-50 text-green-600"
                                    : "border-gray-300 bg-white text-gray-300"
                                }`}
                              >
                                <CheckCircle className="h-4 w-4" style={{ visibility: included ? "visible" : "hidden" }} />
                              </span>
                            </div>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
