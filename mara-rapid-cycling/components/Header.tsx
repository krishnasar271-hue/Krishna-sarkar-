"use client";

import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-brand-black text-white sticky top-0 z-50 shadow-lg">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="text-2xl font-bold tracking-tight">
            <span className="text-brand-red">MARA</span> RAPID
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="hover:text-brand-red transition-colors duration-200">
              Home
            </Link>
            <Link href="/shop" className="hover:text-brand-red transition-colors duration-200">
              Shop
            </Link>
            <Link href="/team" className="hover:text-brand-red transition-colors duration-200">
              Team
            </Link>
            <Link href="/blog" className="hover:text-brand-red transition-colors duration-200">
              Blog
            </Link>
            <Link href="/contact" className="hover:text-brand-red transition-colors duration-200">
              Contact
            </Link>
            <button className="bg-brand-red hover:bg-red-700 px-6 py-2 rounded-md transition-all duration-300 transform hover:scale-105">
              Shop Now
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white focus:outline-none"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {mobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-4">
            <Link
              href="/"
              className="block hover:text-brand-red transition-colors duration-200"
              onClick={() => setMobileMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              href="/shop"
              className="block hover:text-brand-red transition-colors duration-200"
              onClick={() => setMobileMenuOpen(false)}
            >
              Shop
            </Link>
            <Link
              href="/team"
              className="block hover:text-brand-red transition-colors duration-200"
              onClick={() => setMobileMenuOpen(false)}
            >
              Team
            </Link>
            <Link
              href="/blog"
              className="block hover:text-brand-red transition-colors duration-200"
              onClick={() => setMobileMenuOpen(false)}
            >
              Blog
            </Link>
            <Link
              href="/contact"
              className="block hover:text-brand-red transition-colors duration-200"
              onClick={() => setMobileMenuOpen(false)}
            >
              Contact
            </Link>
            <button className="w-full bg-brand-red hover:bg-red-700 px-6 py-2 rounded-md transition-colors duration-300">
              Shop Now
            </button>
          </div>
        )}
      </nav>
    </header>
  );
}
