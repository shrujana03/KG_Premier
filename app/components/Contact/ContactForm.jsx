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

    const form = e.currentTarget;
    const formData = new FormData(form);
    formData.append('access_key', process.env.NEXT_PUBLIC_WEB3FORMS_KEY);

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: formData,
      });
      const result = await res.json();

      if (result.success) {
        setStatus({ ok: true, message: 'Message sent. We will get back to you shortly.' });
        form.reset();
      } else {
        setStatus({ ok: false, message: 'Something went wrong — try again later.' });
      }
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
      <h2 className="text-3xl font-bold mb-6">
        Send Us a <span className="text-gradient-primary">Message</span>
      </h2>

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
            <input id="subject" name="subject" required className="w-full px-4 py-3 rounded-lg border border-secondary-200 focus:outline-none focus:border-primary-500 transition-colors" placeholder="What's this about?" />
          </div>
        </div>

        <div className="mb-6">
          <label htmlFor="message" className="block text-secondary-800 font-medium mb-2">Your Message *</label>
          <textarea id="message" name="message" rows="5" required className="w-full px-4 py-3 rounded-lg border border-secondary-200 focus:outline-none focus:border-primary-500 transition-colors" placeholder="How can we help you?" />
        </div>

        <div className="relative">
          <button
            type="submit"
            disabled={sending}
            className="btn-primary text-lg w-full disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <FiSend className="w-5 h-5" />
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
