"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 py-4 transition-all duration-300 ${
        scrolled
          ? "bg-white/10 backdrop-blur-md shadow-md"
          : "bg-transparent"
      }`}
    >
      <div className="container-custom flex items-center justify-between">
        {/* Logo */}
        <Link href="/" aria-label="Home" className="z-10 flex items-center gap-3 focus:outline-none">
          <Image
            src="/kpremierq.png" 
            alt="KP Premier"
            width={48}
            height={48}
            priority
          />
        </Link>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center space-x-8">
          <Link
            className={`font-medium text-base font-semibold focus:outline-none ${
              scrolled ? "text-primary-600" : "text-primary-500"
            } hover:text-primary-500`}
            href="/"
          >
            Home
          </Link>

          {["About", "Stores", "Careers", "Contact"].map((item) => (
            <Link
              key={item}
              href={`/${item.toLowerCase()}`}
              className={`font-medium text-base focus:outline-none ${
                scrolled ? "text-gray-800" : "text-gray-800"
              } hover:text-primary-500`}
            >
              {item}
            </Link>
          ))}
        </div>

        {/* Mobile Button */}
        <button
          className={`lg:hidden z-10 p-2 focus:outline-none ${
            scrolled ? "text-gray-800" : "text-white"
          }`}
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="4" x2="20" y1="12" y2="12" />
            <line x1="4" x2="20" y1="6" y2="6" />
            <line x1="4" x2="20" y1="18" y2="18" />
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="lg:hidden bg-white/90 backdrop-blur-md mt-2">
          <div className="container-custom py-4 flex flex-col space-y-3">
            {["Home", "About", "Stores", "Careers", "Contact"].map((item) => (
              <Link
                key={item}
                href={`/${item.toLowerCase()}`}
                className="text-gray-800 focus:outline-none"
                onClick={() => setOpen(false)}
              >
                {item}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
