import type { PropsWithChildren, ReactNode } from "react";

interface SectionProps extends PropsWithChildren {
  id?: string;
  className?: string;
  headline?: ReactNode;
  description?: ReactNode;
}

export function Section({
  id,
  className = "",
  headline,
  description,
  children,
}: SectionProps) {
  return (
    <section id={id} className={className}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {(headline || description) && (
          <div className="text-center mb-12">
            {headline && (
              <h2 className="text-4xl font-bold text-gray-900 mb-4">{headline}</h2>
            )}
            {description && (
              <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
                {description}
              </p>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
