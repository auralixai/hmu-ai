"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const navLinks = [
  { name: "Offer", href: "/pricing" },
  { name: "Insider", href: "/insider" },
  { name: "Contact", href: "/contact" },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-black">
      <div className="container mx-auto flex items-center justify-between px-4 py-4 md:px-6">
        <Link className="text-xl font-bold tracking-tight text-white" href="/">
          hmu.ai
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-zinc-100 hover:text-white"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex">
          <Link
            href="/contact"
            className="inline-flex h-10 items-center justify-center rounded-full bg-white px-5 text-sm font-bold text-black hover:bg-gray-200"
          >
            Apply
          </Link>
        </div>

        <button
          className="p-2 text-gray-200 md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-white/10 bg-black px-6 py-6 md:hidden">
          <div className="flex flex-col gap-5">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-lg font-medium text-zinc-100"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <Link
              href="/contact"
              className="inline-flex h-12 items-center justify-center rounded-full bg-white text-base font-bold text-black"
              onClick={() => setMobileMenuOpen(false)}
            >
              Apply
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
