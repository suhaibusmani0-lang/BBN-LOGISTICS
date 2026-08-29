'use client';

import { MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function FloatingContact() {
  return (
    <motion.a
      className="waFloat"
      href="https://wa.me/919654969666"
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with BBN on WhatsApp"
      initial={{ y: 80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 2, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ scale: 1.05 }}
      title="Chat with us on WhatsApp"
    >
      <span className="waPulse" />
      <MessageCircle size={24} />
      <span className="waLabel">WhatsApp us</span>
    </motion.a>
  );
}
