// app/components/Contact/ContactForm.jsx
'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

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
            <input id="name" name="name" required className="w-full px-4 py-3 rounded-lg border border-secondary-200 focus:outline-none focus:ring-2 focus:ring-primary-500" placeholder="John Doe" />
          </div>
          <div>
            <label htmlFor="email" className="block text-secondary-800 font-medium mb-2">Email Address *</label>
            <input id="email" name="email" type="email" required className="w-full px-4 py-3 rounded-lg border border-secondary-200 focus:outline-none focus:ring-2 focus:ring-primary-500" placeholder="john@example.com" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <label htmlFor="phone" className="block text-secondary-800 font-medium mb-2">Phone Number</label>
            <input id="phone" name="phone" type="tel" className="w-full px-4 py-3 rounded-lg border border-secondary-200 focus:outline-none focus:ring-2 focus:ring-primary-500" placeholder="(123) 456-7890" />
          </div>
          <div>
            <label htmlFor="subject" className="block text-secondary-800 font-medium mb-2">Subject *</label>
            <select id="subject" name="subject" required className="w-full px-4 py-3 rounded-lg border border-secondary-200 focus:outline-none focus:ring-2 focus:ring-primary-500">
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
          <textarea id="message" name="message" rows="5" required className="w-full px-4 py-3 rounded-lg border border-secondary-200 focus:outline-none focus:ring-2 focus:ring-primary-500" placeholder="How can we help you?" />
        </div>

        <div className="relative">
          <button type="submit" disabled={sending} className="inline-flex items-center justify-center rounded-full font-medium transition-all bg-primary-500 text-white hover:bg-primary-600 active:bg-primary-700 shadow-lg hover:shadow-xl transition-shadow text-lg px-8 py-4 w-full">
            <svg className="mr-2" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m22 2-7 20-4-9-9-4Z"></path><path d="M22 2 11 13"></path>
            </svg>
            {sending ? 'Sending...' : 'Send Message'}
          </button>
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
