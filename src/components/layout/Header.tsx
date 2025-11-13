import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";

const navLinks = [
  { href: "#features", label: "Features" },
  { href: "#how-it-works", label: "How it Works" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-white/95 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          <Link href="#" className="flex items-center">
            <Image src="/images/logo with name.jpg" alt="CoTranslator" width={160} height={36} className="h-9 w-auto" priority />
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="text-gray-700 transition-colors hover-blue">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button className="hidden sm:inline px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover-blue">
              Sign In
            </button>
            <a
              href="#pricing"
              className="px-4 sm:px-6 py-2 text-xs sm:text-sm text-white font-semibold rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl hover-coral"
              style={{ backgroundColor: "#F2685C" }}
            >
              Try Now for Free
            </a>
            <button
              className="md:hidden inline-flex items-center justify-center rounded-md border border-gray-200 p-2 text-gray-700 hover:bg-gray-100"
              onClick={() => setOpen((prev) => !prev)}
              aria-label={open ? "Close navigation" : "Open navigation"}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      <div className={`md:hidden bg-white border-b border-gray-200 transition-all duration-200 ${open ? "max-h-96" : "max-h-0 overflow-hidden"}`}>
        <div className="px-4 pb-4 space-y-3">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="block rounded-lg px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <button className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100">
            Sign In
          </button>
          <a
            href="#pricing"
            className="block w-full rounded-lg bg-[#F2685C] px-3 py-2 text-sm font-semibold text-white text-center hover:shadow"
            onClick={() => setOpen(false)}
          >
            Try Now for Free
          </a>
        </div>
      </div>
    </header>
  );
}
