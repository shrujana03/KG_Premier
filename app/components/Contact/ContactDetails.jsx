// app/components/Contact/ContactDetails.jsx
'use client';

import { motion } from 'framer-motion';

export default function ContactDetails() {
  return (
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="flex flex-col gap-8">
      <div className="bg-primary-500 text-white rounded-2xl shadow-xl p-8">
        <h2 className="text-3xl font-bold mb-6">Get in Touch</h2>
        <div className="space-y-6">
          <div className="flex items-start">
            <svg className="mr-4 flex-shrink-0 mt-1" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path><circle cx="12" cy="10" r="3"></circle></svg>
            <div>
              <h3 className="font-semibold text-lg">Main Office</h3>
              <p>2009 Mackenzie way, Suite 100<br />Cranberry Twp, PA 16066</p>
            </div>
          </div>

          <div className="flex items-start">
            <svg className="mr-4 flex-shrink-0 mt-1" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
            <div>
              <h3 className="font-semibold text-lg">Phone</h3>
              <p><a href="tel:+14125400000" className="underline"> (412) 540-0000</a> (Support)</p>
            </div>
          </div>

          <div className="flex items-start">
            <svg className="mr-4 flex-shrink-0 mt-1" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"><rect width="20" height="16" x="2" y="4" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg>
            <div>
              <h3 className="font-semibold text-lg">Email</h3>
              <p><a href="mailto:info@rbfc.us" className="underline">info@rbfc.us</a> (General Inquiries &amp; Support)</p>
            </div>
          </div>

          <div className="flex items-start">
            <svg className="mr-4 flex-shrink-0 mt-1" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
            <div>
              <h3 className="font-semibold text-lg">Business Hours</h3>
              <p>Monday - Saturday: 10AM - 7PM<br />Sunday: 12PM - 5PM</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-lg p-6 border border-secondary-100">
        <h3 className="text-lg font-semibold mb-2">Need immediate help?</h3>
        <p className="text-secondary-600">Call our support line or visit your nearest store for in-person assistance.</p>
      </div>
    </motion.div>
  );
}
