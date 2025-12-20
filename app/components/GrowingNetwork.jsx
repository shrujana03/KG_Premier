"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function GrowingNetwork() {
  const slides = [
    { id: "states", number: "7", label: "States Served", img: "/earth.webp" },
    { id: "customers", number: "500k+", label: "Customers Served", img: "/handshake.webp" },
    { id: "years", number: "13", label: "Years of Service", img: "/group.webp" },
  ];

  const [index, setIndex] = useState(0);

  // Auto-slide every 4 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-20 relative overflow-hidden bg-gradient-to-br from-orange-500 via-orange-600 to-orange-700">
      <div className="container-custom relative z-10">

        {/* Title (unchanged) */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Our Growing Network</h2>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            As one of the largest Boost Mobile dealers in the nation, we're proud of our expansion and
            commitment to connecting communities.
          </p>
        </div>

        {/* 🔥 Updated Carousel (from second component) */}
        <div className="relative h-[420px] max-w-4xl mx-auto transition-all duration-500">
          <div className="w-full h-full rounded-2xl overflow-hidden relative shadow-xl">

            <AnimatePresence mode="wait">
              <motion.div
                key={slides[index].id}
                initial={{ opacity: 0, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6 }}
                className="absolute inset-0 w-full h-full"
              >
                <div
                  className="w-full h-full bg-cover bg-center"
                  style={{ backgroundImage: `url(${slides[index].img})` }}
                />

                <div className="absolute inset-0 bg-black/25" />

                {/* Text */}
                <div className="absolute inset-0 flex flex-col items-center justify-center text-white px-4">
                  <div className="text-6xl md:text-7xl font-extrabold">{slides[index].number}</div>
                  <p className="text-2xl font-semibold mt-2">{slides[index].label}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls (same style as second component) */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-4">
            {slides.map((slide, i) => (
              <button
                key={slide.id}
                onClick={() => setIndex(i)}
                aria-label={slide.label}
                className={`flex items-center gap-2 focus:outline-none`}
              >
                <div
                  className={`relative transition-all duration-300 ${
                    i === index
                      ? "w-14 h-7 rounded-full bg-white shadow-lg"
                      : "w-8 h-4 rounded-full bg-white/40"
                  }`}
                ></div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
