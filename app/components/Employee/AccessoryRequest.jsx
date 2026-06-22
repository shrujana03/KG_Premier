// app/components/Employee/AccessoryRequest.jsx
'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiSend } from 'react-icons/fi';
import { stores } from '../../data/stores';

// Requests open in the employee's own email app, addressed here
const RECIPIENT = 'elisa@kgpremier.com';

export default function AccessoryRequest() {
  const [opened, setOpened] = useState(false);

  const [mailto, setMailto] = useState('');

  function handleSubmit(e) {
    e.preventDefault();

    const form = e.currentTarget;
    const data = new FormData(form);
    const employee = (data.get('employee_name') || '').toString().trim();
    const store = (data.get('store_name') || '').toString().trim();
    const accessories = (data.get('accessories') || '').toString().trim();

    const subject = `Accessory Request — ${employee || 'Employee'}`;
    const body = [
      `Employee Name: ${employee}`,
      `Store Name: ${store}`,
      '',
      'Accessories Requested:',
      accessories,
    ].join('\n');

    const su = encodeURIComponent(subject);
    const bd = encodeURIComponent(body);

    // Opens a pre-filled Gmail compose window in a new tab — works in any browser, no mail app needed
    const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${RECIPIENT}&su=${su}&body=${bd}`;
    window.open(gmail, '_blank', 'noopener,noreferrer');

    // Fallback for anyone not using Gmail (opens their default mail app)
    setMailto(`mailto:${RECIPIENT}?subject=${su}&body=${bd}`);
    setOpened(true);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-white rounded-2xl shadow-xl p-8 border border-secondary-200 max-w-2xl mx-auto"
    >
      <h2 className="text-3xl font-black tracking-tight text-secondary-900 mb-2">
        Accessory <span className="text-primary-600">Request</span>
      </h2>
      <p className="text-secondary-600 mb-8">
        Fill this out and hit submit — your email app opens with the request ready to send to the
        accessories team.
      </p>

      <form onSubmit={handleSubmit} noValidate>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <label htmlFor="employee_name" className="block text-secondary-800 font-medium mb-2">
              Employee Name *
            </label>
            <input
              id="employee_name"
              name="employee_name"
              required
              className="w-full px-4 py-3 rounded-lg border border-secondary-200 focus:outline-none focus:border-primary-500 transition-colors"
              placeholder="Jane Doe"
            />
          </div>
          <div>
            <label htmlFor="store_name" className="block text-secondary-800 font-medium mb-2">
              Store *
            </label>
            <select
              id="store_name"
              name="store_name"
              required
              defaultValue=""
              className="w-full px-4 py-3 rounded-lg border border-secondary-200 bg-white focus:outline-none focus:border-primary-500 transition-colors"
            >
              <option value="" disabled>
                Select your store…
              </option>
              {stores.map((s) => {
                const label = `${s.city}, ${s.state} — ${s.address}`;
                return (
                  <option key={s.id} value={label}>
                    {label}
                  </option>
                );
              })}
            </select>
          </div>
        </div>

        <div className="mb-6">
          <label htmlFor="accessories" className="block text-secondary-800 font-medium mb-2">
            Accessories Requested *
          </label>
          <textarea
            id="accessories"
            name="accessories"
            rows="6"
            required
            className="w-full px-4 py-3 rounded-lg border border-secondary-200 focus:outline-none focus:border-primary-500 transition-colors"
            placeholder="List the accessories and quantities you need (e.g. 10x iPhone 15 cases, 5x USB-C chargers, 3x screen protectors)"
          />
        </div>

        <button type="submit" className="btn-primary text-lg w-full">
          <FiSend className="w-5 h-5" />
          Send via Gmail
        </button>

        {opened && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-4 rounded-md px-4 py-3 text-sm bg-primary-50 text-primary-800"
          >
            A Gmail compose window opened with your request ready — just press <strong>Send</strong>.
            Not using Gmail?{' '}
            <a href={mailto} className="underline font-semibold">
              open it in your default mail app
            </a>{' '}
            instead.
          </motion.div>
        )}
      </form>
    </motion.div>
  );
}
