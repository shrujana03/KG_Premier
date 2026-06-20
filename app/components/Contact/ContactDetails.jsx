// app/components/Contact/ContactDetails.jsx
'use client';

import { motion } from 'framer-motion';
import { FiMapPin, FiPhone, FiMail, FiClock } from 'react-icons/fi';

export default function ContactDetails() {
  return (
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="flex flex-col gap-8">
      <div className="relative bg-gradient-to-br from-primary-400 via-primary-500 to-primary-600 text-white rounded-2xl shadow-2xl shadow-primary-500/30 p-8 overflow-hidden">
        <div className="absolute -top-12 -right-12 w-48 h-48 bg-white/10 rounded-full blur-3xl" />
        <h2 className="text-3xl font-bold mb-6 relative z-10">Get in Touch</h2>
        <div className="space-y-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="flex items-start"
          >
            <div className="rounded-full bg-white/20 p-2 mr-4 flex-shrink-0 mt-1">
              <FiMapPin className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-1">Main Office</h3>
              <p className="text-white/90">12110 St Charles Rock Rd<br /> Bridgeton, MO 63044</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="flex items-start"
          >
            <div className="rounded-full bg-white/20 p-2 mr-4 flex-shrink-0 mt-1">
              <FiPhone className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-1">Phone</h3>
              <p className="text-white/90"><a href="tel:+13142910093" className="underline hover:text-white transition-colors focus:outline-none">(314) 291-0093</a> (Support)</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="flex items-start"
          >
            <div className="rounded-full bg-white/20 p-2 mr-4 flex-shrink-0 mt-1">
              <FiMail className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-1">Email</h3>
              <p className="text-white/90"><a href="mailto:cameron@kgpremier.com" className="underline hover:text-white transition-colors focus:outline-none">cameron@kgpremier.com</a> (Hiring Manager)</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="flex items-start"
          >
            <div className="rounded-full bg-white/20 p-2 mr-4 flex-shrink-0 mt-1">
              <FiClock className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-1">Business Hours</h3>
              <p className="text-white/90">Monday - Saturday: 10AM - 8PM<br />Sunday: 11PM - 7PM</p>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-lg p-6 border border-secondary-100">
        <h3 className="text-lg font-semibold mb-2">Need immediate help?</h3>
        <p className="text-secondary-600">Call any of our stores or visit your nearest store for in-person assistance.</p>
      </div>
    </motion.div>
  );
}
