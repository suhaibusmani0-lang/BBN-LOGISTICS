import Image from 'next/image';
import Link from 'next/link';
import {
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  ArrowUpRight,
} from 'lucide-react';
import SectionDivider from '@/components/SectionDivider';

export default function Footer() {
  return (
    <footer className="footer">
      {/* Wave divider at top */}
      <SectionDivider variant="wave" color="#020810" className="absolute top-0 left-0 right-0" />

      <div className="footerGlow" />

      <div className="container">
        {/* Top Grid */}
        <div className="footerTop">
          {/* Brand Column */}
          <div>
            <Image
              src="/bbn-lockup.png"
              alt="BBN Logistics and Consultancy"
              width={280}
              height={69}
              style={{ maxWidth: '100%', height: 'auto' }}
            />
            <p className="footerIntro">
              One coordinated partner for freight forwarding, customs clearance
              and DGFT trade compliance.
            </p>
            <div className="socials">
              <a
                href="https://www.linkedin.com/company/bbn-logistics-consulting/"
                target="_blank"
                rel="noreferrer"
                aria-label="BBN on LinkedIn"
              >
                <Linkedin size={18} />
              </a>
              <a
                href="https://www.instagram.com/bbnlogisticsconsulting/"
                target="_blank"
                rel="noreferrer"
                aria-label="BBN on Instagram"
              >
                <Instagram size={18} />
              </a>
              <a href="mailto:kailash@bbnlogistics.com" aria-label="Email BBN">
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* Services Column */}
          <div>
            <span className="footerLabel">Services</span>
            <Link href="/services/freight-logistics">
              Freight & Logistics
            </Link>
            <Link href="/services/customs-dgft">
              Customs & DGFT
            </Link>
            <Link href="/services">
              All Services <ArrowUpRight size={14} />
            </Link>
          </div>

          {/* Company Column */}
          <div>
            <span className="footerLabel">Company</span>
            <Link href="/about">About BBN</Link>
            <Link href="/why-choose-bbn">Why Choose BBN</Link>
            <Link href="/team">Our Team</Link>
            <Link href="/careers">Careers</Link>
            <Link href="/blog">Trade Insights</Link>
          </div>

          {/* Contact Column */}
          <div>
            <span className="footerLabel">Get in touch</span>
            <a href="tel:+919654969666">
              <Phone size={15} />
              +91 96549 69666
            </a>
            <a href="mailto:kailash@bbnlogistics.com">
              <Mail size={15} />
              kailash@bbnlogistics.com
            </a>
            <div className="footerAddress">
              <MapPin size={15} />
              1, Jailab Khorma Road, near Baba Bhaiyan Mandir, Jailab,
              Mahendragarh, Haryana – 123001
            </div>
          </div>
        </div>

        {/* Trust Bar */}
        <div className="footerTrust">
          <span>
            GSTIN <b>06AUTPC9435C1ZK</b>
          </span>
          <span>
            Trade name <b>BBN Logistics</b>
          </span>
          <span>
            Proprietorship <b>Owned by Kailash Chander</b>
          </span>
        </div>

        {/* Bottom Bar */}
        <div className="footerBottom">
          <span>
            © {new Date().getFullYear()} BBN Logistics & Consultancy. All rights
            reserved.
          </span>
          <div>
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms & Conditions</Link>
            <Link href="/faqs">FAQs</Link>
          </div>
        </div>
        
        {/* Credit */}
        <div style={{ textAlign: 'center', marginTop: '20px', paddingBottom: '20px', fontSize: '12px', color: '#6b8099' }}>
          Developed by{' '}
          <a 
            href="https://www.zarnetic.com" 
            target="_blank" 
            rel="noopener noreferrer"
            style={{ color: '#00e5c3', textDecoration: 'none', fontWeight: 600 }}
            className="hover:underline"
          >
            Zarnetic
          </a>
        </div>
      </div>
    </footer>
  );
}
