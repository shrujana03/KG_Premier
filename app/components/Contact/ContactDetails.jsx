// app/components/Contact/ContactDetails.jsx
'use client';

import { motion } from 'framer-motion';
import { FiMapPin, FiPhone, FiMail, FiClock } from 'react-icons/fi';

export default function ContactDetails() {
  return (
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="flex flex-col gap-8">
      <div className="bg-primary-500 text-gray-800 rounded-2xl shadow-xl p-8">
        <h2 className="text-3xl font-bold mb-6">Get in Touch</h2>
        <div className="space-y-6">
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
              <p className="text-gray-800/90">2009 Mackenzie way, Suite 100<br />Cranberry Twp, PA 16066</p>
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
              <p className="text-gray-800/90"><a href="tel:+14125400000" className="underline hover:text-white transition-colors focus:outline-none">(412) 540-0000</a> (Support)</p>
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
              <p className="text-gray-800/90"><a href="mailto:info@kpremier.us" className="underline hover:text-white transition-colors focus:outline-none">info@kpremier.us</a> (General Inquiries &amp; Support)</p>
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
              <p className="text-gray-800/90">Monday - Saturday: 10AM - 7PM<br />Sunday: 12PM - 5PM</p>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-lg p-6 border border-secondary-100">
        <h3 className="text-lg font-semibold mb-2">Need immediate help?</h3>
        <p className="text-secondary-600">Call our support line or visit your nearest store for in-person assistance.</p>
      </div>
    </motion.div>
  );
}
