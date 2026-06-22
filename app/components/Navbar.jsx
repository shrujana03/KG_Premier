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
      className={`fixed inset-x-0 top-0 z-50 bg-gradient-to-r from-primary-500 to-primary-600 transition-shadow duration-200 ${
        scrolled ? "shadow-lg shadow-primary-900/20" : ""
      }`}
    >
      <div className="container-custom flex items-center justify-between h-20">
        {/* Logo */}
        <Link href="/" aria-label="Home" className="z-10 flex items-center gap-3 focus:outline-none">
          <Image
            src="/kpremierq.png"
            alt="KG Premier"
            width={75}
            height={75}
            priority
          />
          <span className="hidden sm:block text-2xl font-extrabold tracking-tight text-black">
            KG PREMIER
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-1">
          {["Home", "Deals", "About", "Team", "Careers", "Contact", "Employee"].map((item) => {
            const href = item === "Home" ? "/" : `/${item.toLowerCase()}`;
            return (
              <Link
                key={item}
                href={href}
                className="px-4 py-2 rounded-full font-semibold text-base text-white/90 hover:text-white hover:bg-white/15 focus:outline-none transition-colors"
              >
                {item}
              </Link>
            );
          })}
          <Link href="/stores" className="btn-dark ml-3 !px-6 !py-2.5 text-sm">
            Find a Store
          </Link>
        </div>

        {/* Mobile Button */}
        <button
          className="lg:hidden z-10 p-2 rounded-lg text-white focus:outline-none"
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
        <div className="lg:hidden bg-primary-600 border-t border-white/15 shadow-lg">
          <div className="container-custom py-4 flex flex-col space-y-1">
            {["Home", "Deals", "About", "Team", "Careers", "Contact", "Employee"].map((item) => (
              <Link
                key={item}
                href={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                className="text-white font-medium py-2.5 px-3 rounded-lg hover:bg-white/15 transition-colors focus:outline-none"
                onClick={() => setOpen(false)}
              >
                {item}
              </Link>
            ))}
            <Link
              href="/stores"
              className="btn-dark justify-center mt-2"
              onClick={() => setOpen(false)}
            >
              Find a Store
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
