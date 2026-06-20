// components/About/StatsCarousel.jsx
'use client';

import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMapPin, FiUsers, FiClock } from 'react-icons/fi';

const slides = [
  {
    id: 'states',
    title: 'States Served',
    value: '9',
    subtitle: 'States Served',
    icon: FiMapPin,
    gradient: 'from-blue-500 to-blue-600',
  },
  {
    id: 'customers',
    title: 'Customers Served',
    value: '500k+',
    subtitle: 'Customers Served',
    icon: FiUsers,
    gradient: 'from-green-500 to-green-600',
  },
  {
    id: 'years',
    title: 'Years of Service',
    value: '13',
    subtitle: 'Years of Service',
    icon: FiClock,
    gradient: 'from-orange-500 to-orange-600',
  },
];

export default function StatsCarousel({ autoPlay = true, interval = 4500 }) {
  const [index, setIndex] = useState(0);
  const timer = useRef(null);

  useEffect(() => {
    if (!autoPlay) return;
    timer.current = window.setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, interval);
    return () => {
      if (timer.current) window.clearInterval(timer.current);
    };
  }, [autoPlay, interval]);

  function go(i) {
    setIndex(i % slides.length);
    if (timer.current) {
      window.clearInterval(timer.current);
      timer.current = null;
    }
  }

  const IconComponent = slides[index].icon;

  return (
    <div className="relative max-w-4xl mx-auto">
      <div className="w-full h-[420px] rounded-2xl overflow-hidden relative shadow-xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={slides[index].id}
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className={`absolute inset-0 w-full h-full bg-gradient-to-br ${slides[index].gradient}`}
          >
            <div className="absolute inset-0 bg-black/20" />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-white px-4">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring" }}
                className="mb-6"
              >
                <IconComponent className="w-24 h-24 opacity-90" />
              </motion.div>
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-6xl md:text-7xl font-extrabold"
              >
                {slides[index].value}
              </motion.div>
              <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-2xl font-semibold mt-4"
              >
                {slides[index].subtitle}
              </motion.p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* controls */}
      <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 flex items-center gap-4">
        {slides.map((s, i) => {
          const active = i === index;
          return (
            <button
              key={s.id}
              onClick={() => go(i)}
              aria-label={`Go to ${s.title}`}
              className={`flex items-center gap-2 focus:outline-none`}
            >
              {/* big rounded semi-circle with square end effect using CSS */}
              <div
                className={`relative flex items-center justify-center transition-all duration-300 ${
                  active ? 'w-14 h-7 rounded-full bg-primary-500' : 'w-8 h-4 rounded-full bg-white/40'
                }`}
                style={{
                  borderRadius: active ? '999px' : '999px',
                  boxShadow: active ? '0 6px 18px rgba(0,0,0,0.18)' : undefined,
                }}
              >
                {/* inner square end effect */}
                <div
                  className={`absolute top-0 ${active ? 'right-0' : 'hidden'}`}
                  style={{
                    width: active ? 12 : 0,
                    height: active ? 24 : 0,
                    background: 'rgba(255,255,255,0.18)',
                    transform: 'translateX(6px)',
                    borderTopRightRadius: 2,
                    borderBottomRightRadius: 2,
                  }}
                />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
