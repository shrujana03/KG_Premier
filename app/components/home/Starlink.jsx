'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

const useCases = [
  {
    id: 'travel',
    label: 'Travel.',
    text: 'Bring your internet with you while traveling, wherever the road takes you.',
    image: 'https://images.unsplash.com/photo-1664725080246-9d5368a0a86b?w=900&q=80&auto=format&fit=crop',
  },
  {
    id: 'camping',
    label: 'Camping.',
    text: 'Camp in the most remote areas and still have high-speed internet at the site.',
    image: 'https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=900&q=80&auto=format&fit=crop',
  },
  {
    id: 'boating',
    label: 'Boating.',
    text: 'Stay connected on the water, even out past where cell signal disappears.',
    image: 'https://images.unsplash.com/photo-1552364708-6f8ac2f76662?w=900&q=80&auto=format&fit=crop',
  },
];

const plans = [
  {
    id: 'roam-100',
    name: 'Roam - 100GB',
    text: 'Up to 300+ Mbps for approximately 1 week of typical use. Reliable connectivity for occasional trips, camping, and getaways. Get unlimited low-speed data after using your Roam data.',
    price: '55',
  },
  {
    id: 'roam-300',
    name: 'Roam - 300GB',
    text: 'Up to 300+ Mbps. Reliable connectivity for regular travelers with multiple trips a month. Get unlimited low-speed data after using your Roam data.',
    price: '80',
  },
  {
    id: 'roam-unlimited',
    name: 'Roam - Unlimited',
    text: 'Up to 300+ Mbps. Our best performing internet on the go with unlimited high-speed data.',
    price: '175',
  },
];

const contourLines = [
  'M0,80 C150,40 350,120 600,80 S950,40 1200,80',
  'M0,140 C200,180 400,100 600,140 S1000,180 1200,140',
  'M0,220 C180,260 380,180 600,220 S980,260 1200,220',
  'M0,320 C220,280 420,360 600,320 S1020,280 1200,320',
  'M0,420 C160,460 380,380 600,420 S960,460 1200,420',
  'M0,500 C240,540 440,460 600,500 S1040,540 1200,500',
];

function ContourBackground() {
  return (
    <svg
      className="absolute inset-0 w-full h-full opacity-[0.08] pointer-events-none"
      preserveAspectRatio="none"
      viewBox="0 0 1200 600"
    >
      {contourLines.map((d, i) => (
        <path key={i} d={d} fill="none" stroke="white" strokeWidth="1" />
      ))}
    </svg>
  );
}

const PANEL_COUNT = 3;

export default function Starlink() {
  const [index, setIndex] = useState(0);

  function handlePanEnd(_, info) {
    if (info.offset.x < -60 && index < PANEL_COUNT - 1) setIndex(index + 1);
    else if (info.offset.x > 60 && index > 0) setIndex(index - 1);
  }

  return (
    <section className="relative bg-black overflow-hidden">
      {/* Thin brand-color seam bridging the white hero into this dark section */}
      <div className="h-1.5 bg-primary-500" />

      <div className="overflow-hidden">
        <motion.div
          className="flex"
          animate={{ x: `-${index * 100}%` }}
          transition={{ type: 'spring', stiffness: 300, damping: 32 }}
          onPanEnd={handlePanEnd}
        >
          {/* Panel 1 — bold Starlink intro */}
          <div className="w-full shrink-0 relative min-h-[560px] flex items-center justify-center px-6 py-20">
            <img
              src="https://images.unsplash.com/photo-1750346230294-e3d85724572c?w=1600&q=80&auto=format&fit=crop"
              alt=""
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/55" />
            <div className="relative z-10 text-center px-4">
              <span className="inline-block mb-5 px-4 py-1.5 rounded-full bg-primary-500/15 text-primary-400 text-sm font-bold border border-primary-500/30 tracking-wide uppercase">
                Now Available at KG Premier
              </span>
              <h2 className="text-7xl sm:text-8xl md:text-9xl font-black tracking-tight text-white mb-4">
                STARLINK
              </h2>
              <p className="text-xl sm:text-2xl text-white/90 max-w-xl mx-auto">
                Internet on the go &mdash; anywhere, anytime.
              </p>
              <p className="mt-8 text-white/60 text-sm">Swipe to see how it works &rarr;</p>
            </div>
          </div>

          {/* Panel 2 — use cases */}
          <div className="w-full shrink-0 relative px-6 py-20 min-h-[560px] flex items-center">
            <ContourBackground />
            <div className="container-custom relative z-10">
              <h2 className="text-4xl md:text-6xl font-black tracking-tight text-white text-center mb-14 max-w-4xl mx-auto">
                Internet for travel, road trips, and anywhere else
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {useCases.map((u) => (
                  <div key={u.id}>
                    <div className="rounded-2xl overflow-hidden h-[220px] sm:h-[260px] border border-white/10">
                      <img src={u.image} alt={u.label} className="w-full h-full object-cover" />
                    </div>
                    <p className="mt-4 text-secondary-300 text-sm leading-relaxed">
                      <span className="font-bold text-white">{u.label}</span> {u.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Panel 3 — plans */}
          <div className="w-full shrink-0 relative px-6 py-20 min-h-[560px] flex items-center">
            <ContourBackground />
            <div className="container-custom relative z-10">
              <h2 className="text-4xl md:text-6xl font-black tracking-tight text-white text-center mb-14">
                High-speed internet on the go
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {plans.map((plan) => (
                  <div key={plan.id} className="rounded-2xl bg-white/5 border border-white/10 p-6">
                    <h4 className="text-lg font-bold text-white mb-2">{plan.name}</h4>
                    <p className="text-secondary-300 text-sm leading-relaxed mb-6">{plan.text}</p>
                    <div className="text-secondary-400 text-xs font-semibold tracking-wide uppercase mb-1">
                      Starting at
                    </div>
                    <div className="text-white">
                      <span className="text-3xl font-black">${plan.price}</span>
                      <span className="text-secondary-400 text-sm">/mo</span>
                    </div>
                  </div>
                ))}
              </div>

              <p className="mt-8 text-secondary-500 text-xs text-center">
                Speeds referenced are maximum available speeds, are not guaranteed, and will be slower during times of congestion.
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Dot controls */}
      <div className="relative z-10 flex justify-center gap-2 pb-8 -mt-2">
        {Array.from({ length: PANEL_COUNT }).map((_, i) => (
          <button key={i} onClick={() => setIndex(i)} aria-label={`Slide ${i + 1}`} className="focus:outline-none">
            <div
              className={`rounded-full transition-all duration-300 ${
                i === index ? 'w-8 h-2 bg-white' : 'w-2 h-2 bg-white/40'
              }`}
            />
          </button>
        ))}
      </div>
    </section>
  );
}
