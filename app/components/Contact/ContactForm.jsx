// app/components/Contact/ContactForm.jsx
'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiSend } from 'react-icons/fi';

export default function ContactForm() {
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setSending(true);
    setStatus(null);

    // Simulate sending — replace with actual API call if needed
    try {
      await new Promise((r) => setTimeout(r, 900));
      setStatus({ ok: true, message: 'Message sent. We will get back to you shortly.' });
      e.currentTarget.reset();
    } catch (err) {
      setStatus({ ok: false, message: 'Something went wrong — try again later.' });
    } finally {
      setSending(false);
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-white rounded-2xl shadow-xl p-8 border border-secondary-100"
    >
      <h2 className="text-3xl font-bold mb-6">Send Us a Message</h2>

      <form onSubmit={handleSubmit} noValidate>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <label htmlFor="name" className="block text-secondary-800 font-medium mb-2">Your Name *</label>
            <input id="name" name="name" required className="w-full px-4 py-3 rounded-lg border border-secondary-200 focus:outline-none focus:border-primary-500 transition-colors" placeholder="John Doe" />
          </div>
          <div>
            <label htmlFor="email" className="block text-secondary-800 font-medium mb-2">Email Address *</label>
            <input id="email" name="email" type="email" required className="w-full px-4 py-3 rounded-lg border border-secondary-200 focus:outline-none focus:border-primary-500 transition-colors" placeholder="john@example.com" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <label htmlFor="phone" className="block text-secondary-800 font-medium mb-2">Phone Number</label>
            <input id="phone" name="phone" type="tel" className="w-full px-4 py-3 rounded-lg border border-secondary-200 focus:outline-none focus:border-primary-500 transition-colors" placeholder="(123) 456-7890" />
          </div>
          <div>
            <label htmlFor="subject" className="block text-secondary-800 font-medium mb-2">Subject *</label>
            <select id="subject" name="subject" required className="w-full px-4 py-3 rounded-lg border border-secondary-200 focus:outline-none focus:border-primary-500 transition-colors">
              <option value="">Select a subject</option>
              <option>General Inquiry</option>
              <option>Store Information</option>
              <option>Technical Support</option>
              <option>Billing Question</option>
              <option>Partnership Opportunity</option>
            </select>
          </div>
        </div>

        <div className="mb-6">
          <label htmlFor="message" className="block text-secondary-800 font-medium mb-2">Your Message *</label>
          <textarea id="message" name="message" rows="5" required className="w-full px-4 py-3 rounded-lg border border-secondary-200 focus:outline-none focus:border-primary-500 transition-colors" placeholder="How can we help you?" />
        </div>

        <div className="relative">
          <motion.button
            type="submit"
            disabled={sending}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center justify-center rounded-full font-medium transition-all bg-primary-500 text-gray-800 hover:bg-primary-600 active:bg-primary-700 shadow-lg hover:shadow-xl text-lg px-8 py-4 w-full disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none"
          >
            <FiSend className="mr-2 w-5 h-5" />
            {sending ? 'Sending...' : 'Send Message'}
          </motion.button>
        </div>

        {status && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className={`mt-4 rounded-md px-4 py-3 text-sm ${status.ok ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'}`}>
            {status.message}
          </motion.div>
        )}
      </form>
    </motion.div>
  );
}
