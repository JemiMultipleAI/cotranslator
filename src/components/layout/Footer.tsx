import Link from "next/link";
import Image from "next/image";

const policyLinks = [
  { href: "https://cotranslator.com/terms", label: "Terms of Service" },
  { href: "https://cotranslator.com/privacy", label: "Privacy Policy" },
  { href: "https://cotranslator.com/cookie", label: "Cookie Policy" },
  { href: "https://cotranslator.com/app-terms", label: "App Terms & Conditions" },
];

const quickLinks = [
  { href: "#features", label: "Features" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#pricing", label: "Plans" },
  { href: "#faq", label: "FAQ" },
];

export function Footer() {
  return (
    <footer className="text-white py-12" style={{ backgroundColor: "#323C49" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <Image src="/images/logo with name.jpg" alt="CoTranslator" width={160} height={36} className="h-9 w-auto" />
              <span className="text-sm text-gray-300">Translate instantly with a screenshot.</span>
            </div>
            <a
              href="#"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/30 text-sm font-medium text-white hover:bg-white/10 transition-colors"
            >
              Back to top
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm text-gray-300">
            <div className="space-y-3 max-w-lg">
              <p>
                CoTranslator is a product developed by Planets Software Pty Ltd (ABN: 14 673 972 597).
              </p>
              <p>
                Level 28, 140 St Georges Terrace, Perth, WA 6000
                <br />
                support@cotranslator.com
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <p className="text-white font-semibold uppercase text-xs tracking-wider">Quick links</p>
                <ul className="space-y-1">
                  {quickLinks.map((link) => (
                    <li key={link.href}>
                      <a href={link.href} className="hover:text-white transition-colors">
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-2">
                <p className="text-white font-semibold uppercase text-xs tracking-wider">Policies</p>
                <ul className="space-y-1">
                  {policyLinks.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="hover:text-white transition-colors">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 pt-6 text-sm text-gray-400">
            <p>© 2025 All rights reserved</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
