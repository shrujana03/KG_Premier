"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function GrowingNetwork() {
  const slides = [
    { id: "states", number: "9", label: "States Served", img: "/earth.webp" },
    { id: "customers", number: "500k+", label: "Customers Served", img: "/handshake.webp" },
    { id: "years", number: "25", label: "Years of Service", img: "/group.webp" },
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
    <section className="py-20 relative bg-secondary-900">
      <div className="container-custom relative z-10">

        {/* Title */}
        <div className="text-center mb-16">
          <span className="inline-block mb-4 px-4 py-1.5 rounded-full bg-primary-500/15 text-primary-400 text-sm font-bold border border-primary-500/30 tracking-wide uppercase">
            Nationwide Reach
          </span>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-white mb-4">Our Growing Network</h2>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">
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

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/20" />

                {/* Text */}
                <div className="absolute inset-0 flex flex-col items-center justify-center text-white px-4">
                  <div className="text-6xl md:text-8xl font-black tracking-tight text-primary-400 drop-shadow-lg">{slides[index].number}</div>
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
                      ? "w-14 h-4 rounded-full bg-primary-500 shadow-lg shadow-primary-500/40"
                      : "w-4 h-4 rounded-full bg-white/40 hover:bg-white/60"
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
