// app/components/Contact/FAQ.jsx
'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronDown } from 'react-icons/fi';

const items = [
  {
    q: 'How do I transfer my number to Boost Mobile?',
    a: 'Transferring your number is easy! Visit any KG Premier location with your current phone, account number, and PIN from your current carrier. Our team will handle the rest.',
  },
  {
    q: 'Can I upgrade my current device?',
    a: 'Yes! We offer device upgrades for eligible customers. Visit your nearest store to check upgrade eligibility and explore our latest devices.',
  },
  {
    q: 'Do you offer international calling plans?',
    a: 'Boost Mobile offers several international calling options. Visit one of our stores for details on international plans and rates for specific countries.',
  },
  {
    q: 'How do I pay my bill?',
    a: 'You can pay your bill at any KG Premier location, through the Boost Mobile app, or online at the Boost Mobile website. We accept cash, credit cards, and debit cards.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {items.map((it, i) => (
        <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }} className={`bg-white rounded-2xl shadow-lg p-8 h-full border transition-colors ${openIndex === i ? 'border-primary-300' : 'border-secondary-100'}`}>
          <button
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
            className="w-full text-left flex items-center justify-between focus:outline-none"
            aria-expanded={openIndex === i}
          >
            <div>
              <h3 className="text-xl font-bold mb-2">{it.q}</h3>
            </div>
            <motion.div
              animate={{ rotate: openIndex === i ? 180 : 0 }}
              className={`ml-4 flex-shrink-0 rounded-full p-2 transition-colors ${openIndex === i ? 'bg-primary-100 text-primary-600' : 'bg-secondary-100 text-secondary-500'}`}
            >
              <FiChevronDown className="w-5 h-5" />
            </motion.div>
          </button>

          <AnimatePresence>
            {openIndex === i && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.25 }} className="mt-4 text-secondary-600">
                <p>{it.a}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      ))}
    </div>
  );
}
