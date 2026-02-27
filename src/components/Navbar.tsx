"use client";
import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#000000]/90 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-md bg-yellow-500 flex items-center justify-center">
              <span className="text-white font-bold text-xs">C</span>
            </div>
            <span className="text-white font-medium text-base tracking-tight">
              Roanuz CricketAPI
            </span>
          </div>

          {/* Center Nav */}
          <div className="hidden md:flex items-center gap-8">
            {["Features", "Endpoints", "Pricing", "Docs"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-[#888] hover:text-white text-sm transition-colors"
              >
                {item.toLowerCase()}
              </a>
            ))}
          </div>

          {/* Right CTA */}
          <div className="hidden md:flex items-center gap-6">
            <a
              href="#"
              className="text-white text-sm transition-colors"
            >
              sign up
            </a>
            <a
              href="#pricing"
              className="bg-yellow-500 hover:bg-yellow-400 text-black text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
            >
              get started →
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-[#888] hover:text-white"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden py-6 flex flex-col gap-4 border-t border-white/5">
            {["Features", "Endpoints", "Pricing", "Docs"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-[#888] hover:text-white text-sm transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                {item.toLowerCase()}
              </a>
            ))}
            <a
              href="#pricing"
              className="bg-yellow-500 hover:bg-yellow-400 text-black text-sm font-semibold px-4 py-2 rounded-lg transition-colors text-center"
            >
              get started →
            </a>
          </div>
        )}
      </div>
    </nav>
  );
}
