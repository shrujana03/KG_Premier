// components/About/JourneyTimeline.jsx
'use client';

import { motion } from 'framer-motion';

const events = [
  { year: '2017', title: 'Our Beginning', text: 'KP Premier launched with our first stores in Pittsburgh, PA.' },
  { year: '2020', title: 'Initial Takeoff', text: 'Opened multiple locations and entered new cities.' },
  { year: '2022', title: 'Multi-State Expansion', text: 'Entered new states, expanded footprint.' },
  { year: '2023', title: 'Coming Home', text: 'Became largest Boost partner in Eastern PA.' },
  { year: '2024', title: 'Reaching Milestones', text: 'Most acquisitions and new store openings.' },
  { year: '2025', title: 'Today & Beyond', text: 'Operating 75+ stores across 5 states.' },
];

export default function JourneyTimeline() {
  return (
    <section className="relative py-28 overflow-hidden bg-gradient-to-b from-[#fff7f0] via-white to-[#fffaf5]">
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-[#ff6900] rounded-full filter blur-3xl opacity-20" />
      <div className="absolute top-20 right-[-100px] w-72 h-72 bg-[#ffae42] rounded-full filter blur-2xl opacity-30" />

      <div className="relative z-10 max-w-6xl mx-auto px-4">
        <div className="max-w-3xl mb-12 text-center mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold mb-4"
          >
            Our Journey
          </motion.h2>
          <p className="text-xl text-secondary-600">From our humble beginnings to becoming a leading Boost Mobile dealer.</p>
          <div className="h-1 w-24 bg-primary-500 mt-6 mx-auto" />
        </div>

        <div className="relative mt-24">
          <div className="absolute left-1/2 transform -translate-x-1/2 w-[4px] bg-gradient-to-b from-[#ff6900] to-[#ffae42] rounded-full z-0 h-full hidden md:block" />
          <div className="flex flex-col gap-20">
            {events.map((e, idx) => (
              <motion.div
                key={e.year}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`relative flex flex-col md:flex-row items-center ${idx % 2 === 0 ? '' : 'md:flex-row-reverse'}`}
              >
                <div className="absolute top-0 left-1/2 md:left-1/2 w-6 h-6 bg-gradient-to-br from-[#ff6900] to-[#ffae42] rounded-full border-4 border-white shadow-xl z-10 transform -translate-x-1/2" />
                <div className={`w-full md:w-[calc(50%-2rem)] ${idx % 2 === 0 ? 'md:pr-8 md:mr-auto' : 'md:pl-8 md:ml-auto'}`}>
                  <div className="relative bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-6 hover:shadow-2xl transition-all border-l-4 border-[#ff6900]">
                    <div className="text-[#ff6900] text-xl font-bold mb-2">{e.year}</div>
                    <h3 className="text-2xl font-semibold text-gray-900 mb-2">{e.title}</h3>
                    <p className="text-gray-700">{e.text}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
