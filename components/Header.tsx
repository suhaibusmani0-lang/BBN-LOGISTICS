'use client';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronDown, Menu, X, Phone, ArrowUpRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const services = [
  { href: '/services/freight-logistics', label: 'Freight & Logistics' },
  { href: '/services/customs-dgft', label: 'Customs & DGFT' },
];

const navLinks = [
  { href: '/about', label: 'About' },
  { href: '/industries', label: 'Industries' },
  { href: '/process', label: 'Process' },
  { href: '/why-choose-bbn', label: 'Why BBN' },
  { href: '/blog', label: 'Insights' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <>
      {/* Top Utility Bar */}
      <div className="topbar">
        <div className="container topbarInner">
          <span>Global Trade • Freight • Customs • Compliance</span>
          <div>
            <a href="mailto:kailash@bbnlogistics.com">kailash@bbnlogistics.com</a>
            <span className="topSep">•</span>
            <a href="tel:+919654969666">+91 96549 69666</a>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header
        className={`header transition-all duration-500 ${scrolled ? 'scrolled' : ''}`}
        style={scrolled ? { borderBottomColor: 'rgba(0,229,195,0.08)' } : undefined}
      >
        <div className="container nav">
          {/* Brand Logo */}
          <Link href="/" className="brand" onClick={() => setOpen(false)}>
            <Image
              src="/bbn-lockup.png"
              alt="BBN Logistics and Consultancy"
              width={220}
              height={54}
              priority
            />
            <span className="brandGlow" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="links">
            {navLinks.slice(0, 1).map(link => (
              <Link key={link.href} href={link.href}>
                {link.label}
              </Link>
            ))}

            {/* Services Dropdown */}
            <div className="navDrop">
              <button className="navDropBtn">
                Services <ChevronDown size={14} />
              </button>
              <div className="navMenu">
                {services.map(s => (
                  <Link key={s.href} href={s.href}>
                    {s.label}
                    <ArrowUpRight size={14} />
                  </Link>
                ))}
                <Link href="/services">
                  View all services
                  <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>

            {navLinks.slice(1).map(link => (
              <Link key={link.href} href={link.href}>
                {link.label}
              </Link>
            ))}

            <a href="tel:+919654969666" className="navPhone">
              <Phone size={14} /> Call
            </a>

            {/* CTA Button with glow */}
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link href="/contact" className="btn primary navCta">
                Get a Quote <ArrowUpRight size={15} />
              </Link>
            </motion.div>
          </nav>

          {/* Mobile Actions */}
          <div className="mobileActions">
            <a
              href="tel:+919654969666"
              aria-label="Call BBN"
              className="mobileIcon"
            >
              <Phone size={18} />
            </a>
            <button
              onClick={() => setOpen(!open)}
              className="mobileIcon"
              aria-label="Toggle navigation"
            >
              <AnimatePresence mode="wait">
                {open ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <X size={21} />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Menu size={21} />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>

        {/* Mobile Full-Screen Menu */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="mobileMenu overflow-hidden"
              style={{
                position: 'fixed',
                inset: 0,
                top: 116,
                zIndex: 99,
                background: 'rgba(3, 11, 26, 0.98)',
                backdropFilter: 'blur(24px)',
              }}
            >
              <div className="container" style={{ paddingTop: 32 }}>
                <nav style={{ display: 'grid', gap: 4 }}>
                  {[
                    { href: '/about', label: 'About' },
                    ...services.map(s => ({ href: s.href, label: s.label })),
                    { href: '/services', label: 'All Services' },
                    { href: '/industries', label: 'Industries' },
                    { href: '/process', label: 'Process' },
                    { href: '/why-choose-bbn', label: 'Why BBN' },
                    { href: '/blog', label: 'Insights' },
                  ].map((link, i) => (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05, duration: 0.3 }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setOpen(false)}
                        style={{
                          display: 'block',
                          padding: '18px 0',
                          fontSize: 18,
                          fontWeight: 700,
                          color: '#dce8f5',
                          borderBottom: '1px solid rgba(255,255,255,0.04)',
                        }}
                      >
                        {link.label}
                      </Link>
                    </motion.div>
                  ))}

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.4 }}
                    style={{ marginTop: 24 }}
                  >
                    <Link
                      href="/contact"
                      className="btn primary"
                      onClick={() => setOpen(false)}
                      style={{ width: '100%', justifyContent: 'center' }}
                    >
                      Get a Quote <ArrowUpRight size={16} />
                    </Link>
                  </motion.div>
                </nav>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
