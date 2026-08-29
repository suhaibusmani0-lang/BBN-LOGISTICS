'use client';

import Link from 'next/link';
import { ArrowUpRight, Ship, ShieldCheck, Plane, Anchor, Truck, FileCheck2, BookOpen, Scale } from 'lucide-react';
import { motion } from 'framer-motion';

const subServices = {
  freight: ['Air Freight', 'Ocean FCL/LCL', 'Road/Multimodal', 'Warehousing', 'Cargo Insurance'],
  customs: ['Import/Export Clearance', 'IEC Registration', 'AEO Certification', 'MOOWR', 'EPCG / DFIA'],
};

export default function ServiceCard({ customs = false }: { customs?: boolean }) {
  const Icon = customs ? ShieldCheck : Ship;
  const title = customs
    ? 'Customs Clearance & DGFT Consultancy'
    : 'Freight & Logistics Services';
  const desc = customs
    ? 'CHA clearance, IEC, AEO, MOOWR, EPCG, ICEGATE, AD Code and export incentives.'
    : 'Air, ocean, road/multimodal, warehousing, distribution and cargo insurance.';
  const tags = customs ? subServices.customs : subServices.freight;

  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
    >
      <Link
        href={'/services/' + (customs ? 'customs-dgft' : 'freight-logistics')}
        className="card serviceDark block h-full"
        style={{ position: 'relative', overflow: 'hidden' }}
      >
        {/* Background glow */}
        <div
          style={{
            position: 'absolute',
            width: 220,
            height: 220,
            right: -80,
            bottom: -80,
            borderRadius: '50%',
            background: customs
              ? 'radial-gradient(circle, rgba(255,159,28,0.08), transparent 70%)'
              : 'radial-gradient(circle, rgba(0,229,195,0.08), transparent 70%)',
            transition: 'opacity 0.3s',
          }}
        />

        {/* Icon with glow */}
        <div
          className="icon"
          style={{
            background: customs
              ? 'rgba(255,159,28,0.08)'
              : 'rgba(0,229,195,0.08)',
            borderColor: customs
              ? 'rgba(255,159,28,0.15)'
              : 'rgba(0,229,195,0.15)',
            color: customs ? '#ff9f1c' : '#00e5c3',
          }}
        >
          <motion.div whileHover={{ rotate: 15, scale: 1.1 }}>
            <Icon size={22} />
          </motion.div>
        </div>

        {/* Eyebrow */}
        <div
          className="eyebrow"
          style={{
            marginTop: 20,
            color: customs ? '#ffb957' : '#5bfce0',
          }}
        >
          {customs ? 'Pillar 02' : 'Pillar 01'}
        </div>

        {/* Title */}
        <h3 style={{ fontSize: 28, marginBottom: 12, letterSpacing: '-0.02em' }}>
          {title}
        </h3>

        {/* Description */}
        <p style={{ color: '#8ca3bb', lineHeight: 1.75, marginBottom: 16 }}>
          {desc}
        </p>

        {/* Sub-service tags (hover reveal) */}
        <div
          style={{
            display: 'flex',
            gap: 6,
            flexWrap: 'wrap',
            marginBottom: 20,
          }}
        >
          {tags.map(tag => (
            <span
              key={tag}
              style={{
                padding: '6px 10px',
                borderRadius: 999,
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.06)',
                fontSize: 11,
                fontWeight: 700,
                color: '#7b93ad',
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* CTA */}
        <motion.b
          className="flex items-center gap-2"
          style={{ color: customs ? '#ffb957' : '#5bfce0' }}
          whileHover={{ x: 6 }}
        >
          Explore service <ArrowUpRight size={17} />
        </motion.b>
      </Link>
    </motion.div>
  );
}
