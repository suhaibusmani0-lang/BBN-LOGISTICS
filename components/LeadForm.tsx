'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Loader2 } from 'lucide-react';

export default function LeadForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate submission delay
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  return (
    <AnimatePresence mode="wait">
      {submitted ? (
        <motion.div
          key="success"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          style={{
            textAlign: 'center',
            padding: '40px 24px',
            borderRadius: 20,
            background: 'rgba(0, 229, 195, 0.06)',
            border: '1px solid rgba(0, 229, 195, 0.15)',
          }}
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          >
            <CheckCircle2
              size={48}
              style={{ color: '#00e5c3', margin: '0 auto 16px' }}
            />
          </motion.div>
          <b style={{ fontSize: 20, display: 'block', marginBottom: 8 }}>
            Thank you!
          </b>
          <p className="muted" style={{ margin: 0 }}>
            Your enquiry has been captured. Connect this form to email/CRM
            before production.
          </p>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          className="form"
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.4 }}
        >
          <div className="grid g2">
            <div style={{ position: 'relative' }}>
              <input
                className="input"
                placeholder="Name"
                required
                autoComplete="name"
              />
            </div>
            <div style={{ position: 'relative' }}>
              <input
                className="input"
                placeholder="Company"
                autoComplete="organization"
              />
            </div>
          </div>

          <div className="grid g2">
            <div style={{ position: 'relative' }}>
              <input
                className="input"
                type="email"
                placeholder="Email"
                required
                autoComplete="email"
              />
            </div>
            <div style={{ position: 'relative' }}>
              <input
                className="input"
                placeholder="Phone"
                required
                autoComplete="tel"
              />
            </div>
          </div>

          <select className="input" defaultValue="">
            <option value="" disabled>
              Service Interested In
            </option>
            <option>Freight & Logistics</option>
            <option>Customs Clearance</option>
            <option>DGFT Consultancy</option>
          </select>

          <textarea
            className="input"
            rows={4}
            placeholder="Tell us about your shipment or requirement"
          />

          <motion.button
            className="btn primary"
            type="submit"
            disabled={loading}
            whileHover={{ scale: loading ? 1 : 1.02 }}
            whileTap={{ scale: loading ? 1 : 0.98 }}
            style={{
              width: '100%',
              justifyContent: 'center',
              opacity: loading ? 0.7 : 1,
            }}
          >
            {loading ? (
              <>
                <Loader2
                  size={18}
                  style={{ animation: 'spinSlow 1s linear infinite' }}
                />
                Sending...
              </>
            ) : (
              'Request a Free Consultation'
            )}
          </motion.button>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
