// components/About/StatsCarousel.jsx
'use client';

import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const slides = [
  {
    id: 'states',
    title: 'States Served',
    value: '5',
    subtitle: 'States Served',
    img: '/images/map-marked-with-pins.jpg',
  },
  {
    id: 'customers',
    title: 'Customers Served',
    value: '500k+',
    subtitle: 'Customers Served',
    img: '/images/avatar-1.jpg', // placeholder — you can replace
  },
  {
    id: 'years',
    title: 'Years of Service',
    value: '13',
    subtitle: 'Years of Service',
    img: '/images/avatar-2.jpg',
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

  return (
    <div className="relative max-w-4xl mx-auto">
      <div className="w-full h-[420px] rounded-2xl overflow-hidden relative shadow-xl">
        {/* background image (fallback solid bg if image missing) */}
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
              style={{
                backgroundImage: `url(${slides[index].img})`,
              }}
            />
            <div className="absolute inset-0 bg-black/25" />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-white px-4">
              <div className="text-6xl md:text-7xl font-extrabold">{slides[index].value}</div>
              <p className="text-2xl font-semibold mt-2">{slides[index].subtitle}</p>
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
