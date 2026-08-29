'use client';

import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Globe2,
  ShieldCheck,
  Truck,
  Zap,
  Phone,
  FileCheck2,
  Warehouse,
  Ship,
  Plane,
  Boxes,
  BadgeCheck,
  Anchor,
  UserCheck,
  Wallet,
  Building2,
  Star,
  Quote,
} from 'lucide-react';
import ServiceCard from '@/components/ServiceCard';
import { industries, steps, usp } from '@/lib/content';
import {
  FadeIn,
  Reveal,
  ScaleIn,
  StaggerContainer,
  StaggerItem,
  BlurIn,
} from '@/components/Animations';
import { motion } from 'framer-motion';
import ParticleNetwork from '@/components/ParticleNetwork';
import AnimatedCounter from '@/components/AnimatedCounter';
import GradientText from '@/components/GradientText';
import InfiniteMarquee from '@/components/InfiniteMarquee';
import SectionDivider from '@/components/SectionDivider';
import TextReveal from '@/components/TextReveal';
import Tilt3DCard from '@/components/Tilt3DCard';
import PremiumGlobe from '@/components/Globe';
import GlowCard from '@/components/GlowCard';

const uspIcons = [Building2, Globe2, Zap, Wallet, UserCheck, ShieldCheck];
const uspDescriptions = [
  'Licensed CHA + freight forwarding together — no handoff between vendors.',
  'ICEGATE & DGFT filing network positioned for major ports and airports.',
  'Fewer delays because documentation and freight are managed together.',
  'Transparent quoting designed to reduce surprise charges.',
  'One relationship manager from start to finish.',
  'Post-clearance support for filings, records and trade compliance.',
];

const industryIcons = [
  Boxes,
  ShieldCheck,
  Warehouse,
  Truck,
  Boxes,
  ShieldCheck,
  Warehouse,
  Truck,
];

const trustItems = [
  'Licensed CHA',
  'ICEGATE Registered',
  'DGFT Certified',
  'PAN-India Reach',
  'ISO-Compliant Processes',
  'Bonded Warehouse Support',
  'AEO Advisory',
  'MOOWR Consultancy',
];

const testimonials = [
  'BBN cleared our shipment two days faster than our previous agent — and handled the freight too.',
  'Finally a consultant who explains AEO and MOOWR in plain language.',
  'One point of contact made our export process much easier to manage.',
];

export default function Home() {
  return (
    <main>
      {/* ========== SECTION 1: CINEMATIC HERO ========== */}
      <section className="hero" style={{ padding: '110px 0 100px' }}>
        {/* Cinematic Video Background */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover opacity-40 mix-blend-screen"
            poster="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2000&auto=format&fit=crop"
          >
            <source src="https://assets.mixkit.co/videos/preview/mixkit-aerial-view-of-a-cargo-ship-at-sea-43663-large.mp4" type="video/mp4" />
          </video>
          {/* Gradients to fade video into the dark theme seamlessly */}
          <div className="absolute inset-0 bg-gradient-to-r from-[var(--navy)] via-[var(--navy)]/80 to-[var(--navy)]/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--navy)] via-transparent to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-b from-[var(--navy)]/50 via-transparent to-transparent" />
        </div>

        {/* Particle Network Background */}
        <ParticleNetwork
          className="absolute inset-0 z-0 opacity-70 mix-blend-screen"
          particleCount={40}
          color="#00e5c3"
        />

        <div className="container heroGrid" style={{ position: 'relative', zIndex: 1 }}>
          {/* Left: Content */}
          <div>
            <FadeIn>
              <div className="eyebrow">
                Freight • Customs • DGFT • Trade Compliance
              </div>
            </FadeIn>

            <Reveal delay={0.2}>
              <h1 className="display">
                Move cargo.
                <br />
                <span>Clear smarter.</span>
              </h1>
            </Reveal>

            <FadeIn delay={0.4}>
              <p className="lead">
                BBN Logistics and Consultancy brings freight forwarding, customs
                clearance and trade compliance into one accountable workflow — so
                your shipment journey has fewer handoffs and more control.
              </p>
            </FadeIn>

            <FadeIn delay={0.4}>
              <div className="heroActions">
                <Link href="/contact" className="btn primary w-full sm:w-auto">
                  Get a Free Quote <ArrowRight size={18} />
                </Link>
                <Link href="/services" className="btn ghost w-full sm:w-auto">
                  Explore the BBN way
                </Link>
              </div>
            </FadeIn>

            <FadeIn delay={0.8}>
              <div className="pills">
                <span className="pill">PAN-India Reach</span>
                <span className="pill">Freight + Compliance</span>
                <span className="pill">Dedicated Relationship Manager</span>
              </div>
            </FadeIn>
          </div>

          {/* Right: Hero Visual */}
          <ScaleIn delay={0.4}>
            <div className="flex items-center justify-center w-full min-h-[350px]">
              <PremiumGlobe />
            </div>
          </ScaleIn>
        </div>
      </section>

      {/* ========== SECTION 2: TRUST BAR / STATS MARQUEE ========== */}
      <section
        style={{
          background: 'rgba(0, 229, 195, 0.03)',
          borderTop: '1px solid rgba(0,229,195,0.06)',
          borderBottom: '1px solid rgba(0,229,195,0.06)',
          padding: '20px 0',
        }}
      >
        <InfiniteMarquee speed={35} pauseOnHover>
          {trustItems.map((item, i) => (
            <span
              key={item}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '10px 20px',
                fontSize: 13,
                fontWeight: 800,
                color: '#7b93ad',
                whiteSpace: 'nowrap',
              }}
            >
              <CheckCircle2 size={14} color="#00e5c3" />
              {item}
            </span>
          ))}
        </InfiniteMarquee>
      </section>

      {/* ========== SECTION 3: TWO SERVICE PILLARS ========== */}
      <section className="section">
        <div className="container">
          <div className="kickerRow">
            <FadeIn>
              <div>
                <div className="eyebrow">Two service pillars</div>
                <h2 className="h2">
                  The complete trade journey,{' '}
                  <GradientText>connected.</GradientText>
                </h2>
              </div>
            </FadeIn>
            <Link href="/services" className="serviceLink">
              Explore all services <ArrowRight size={17} />
            </Link>
          </div>

          <FadeIn delay={0.2}>
            <p className="muted" style={{ maxWidth: 850 }}>
              Most importers and exporters need a mover and a clearing partner.
              BBN combines both under one roof, with consultancy depth for the
              compliance layer that keeps trade moving.
            </p>
          </FadeIn>

          <div className="grid g2" style={{ marginTop: 32 }}>
            <FadeIn direction="right">
              <ServiceCard />
            </FadeIn>
            <FadeIn direction="left">
              <ServiceCard customs />
            </FadeIn>
          </div>
        </div>
      </section>

      <SectionDivider variant="wave" color="#f6f9fc" />

      {/* ========== SECTION 4: WHY BBN (USPs) ========== */}
      <section className="section sectionWhite">
        <div className="container">
          <FadeIn>
            <div className="eyebrow" style={{ color: '#00e5c3' }}>
              Why BBN
            </div>
            <h2 className="h2">
              Built around <GradientText>less friction.</GradientText>
            </h2>
          </FadeIn>

          <StaggerContainer
            className="grid g3"
            staggerDelay={0.08}
            style={{ marginTop: 32 }}
          >
            {usp.map((x, i) => {
              const I = uspIcons[i];
              return (
                <StaggerItem key={x}>
                  <Tilt3DCard maxTilt={5}>
                    <div className="card" style={{ height: '100%' }}>
                      <div className="icon">
                        <I size={22} />
                      </div>
                      <div
                        className="featureNumber"
                        style={{ margin: '12px 0 4px' }}
                      >
                        0{i + 1}
                      </div>
                      <h3 style={{ marginBottom: 8 }}>{x}</h3>
                      <p className="muted">{uspDescriptions[i]}</p>
                    </div>
                  </Tilt3DCard>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      <SectionDivider variant="curve" color="#030b1a" />

      {/* ========== SECTION 5: INDUSTRIES (BENTO GRID) ========== */}
      <section className="section">
        <div className="container">
          <div className="kickerRow">
            <FadeIn>
              <div>
                <div className="eyebrow">Industries we serve</div>
                <h2 className="h2">
                  Sector-aware support for{' '}
                  <GradientText>real cargo.</GradientText>
                </h2>
              </div>
            </FadeIn>
            <div className="trustStrip">
              <span className="trustChip">Import</span>
              <span className="trustChip">Export</span>
              <span className="trustChip">Compliance</span>
            </div>
          </div>

          <StaggerContainer
            className="bentoGrid"
            staggerDelay={0.06}
            style={{ marginTop: 32 }}
          >
            {industries.map((x, i) => {
              const I = industryIcons[i % industryIcons.length];
              return (
                <StaggerItem key={x}>
                  <div className="card industryCard">
                    <div className="icon" style={{ width: 42, height: 42 }}>
                      <I size={19} />
                    </div>
                    <div>
                      <h3 style={{ marginBottom: 7 }}>{x}</h3>
                      <p className="small">
                        Freight, clearance and compliance support tailored to the
                        sector.
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* ========== SECTION 6: PROCESS TIMELINE ========== */}
      <section className="section sectionDark relative overflow-hidden">
        {/* Cinematic Video Background */}
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover opacity-15 mix-blend-screen"
            poster="https://images.unsplash.com/photo-1494412651409-8963ce7935a7?q=80&w=2000&auto=format&fit=crop"
          >
            <source src="https://assets.mixkit.co/videos/preview/mixkit-shipping-containers-in-a-cargo-port-41589-large.mp4" type="video/mp4" />
          </video>
          {/* Gradients to fade video into the dark theme seamlessly */}
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--navy)] via-transparent to-[var(--navy)]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[var(--navy)] via-transparent to-[var(--navy)]" />
        </div>

        <div className="container relative z-10">
          <div className="kickerRow">
            <FadeIn>
              <div>
                <div className="eyebrow">Our process</div>
                <h2 className="h2">
                  A clear five-step{' '}
                  <GradientText>operating rhythm.</GradientText>
                </h2>
              </div>
            </FadeIn>
            <motion.div
              animate={{ rotate: [0, 10, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              <BadgeCheck size={42} color="#00e5c3" />
            </motion.div>
          </div>

          <div className="numberList" style={{ marginTop: 32 }}>
            {steps.map((x, i) => (
              <FadeIn key={x} delay={i * 0.1} direction="left">
                <div className="numberItem">
                  <b>0{i + 1}</b>
                  <div>
                    <strong style={{ fontSize: 18, color: '#e0ecf6' }}>
                      {x}
                    </strong>
                    <p className="muted" style={{ margin: '6px 0 0' }}>
                      One connected workflow, designed to keep decisions moving
                      and documentation visible.
                    </p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider variant="tilt" color="#f6f9fc" />

      {/* ========== SECTION 7: TESTIMONIALS SPOTLIGHT ========== */}
      <section className="section sectionWhite">
        <div className="container">
          <FadeIn>
            <div className="eyebrow" style={{ color: '#00e5c3' }}>
              Client stories
            </div>
            <h2 className="h2">
              Trusted by businesses that{' '}
              <GradientText>move cargo.</GradientText>
            </h2>
          </FadeIn>

          <StaggerContainer
            className="grid g3"
            staggerDelay={0.1}
            style={{ marginTop: 32 }}
          >
            {testimonials.map((q, i) => (
              <StaggerItem key={i}>
                <div className="card" style={{ height: '100%' }}>
                  <div
                    style={{
                      fontSize: 48,
                      lineHeight: 1,
                      fontWeight: 900,
                      background: 'linear-gradient(135deg, #ff9f1c, #ffb957)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      marginBottom: 12,
                    }}
                  >
                    "
                  </div>
                  <p style={{ fontSize: 17, lineHeight: 1.7, marginBottom: 16 }}>
                    {q}
                  </p>
                  <div
                    style={{
                      display: 'flex',
                      gap: 3,
                      marginBottom: 12,
                    }}
                  >
                    {[...Array(5)].map((_, j) => (
                      <Star
                        key={j}
                        size={14}
                        fill="#ff9f1c"
                        color="#ff9f1c"
                      />
                    ))}
                  </div>
                  <span className="small">
                    Sample testimonial — replace with approved client details.
                  </span>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <SectionDivider variant="wave" color="#030b1a" />

      {/* ========== SECTION 8: BOTTOM CTA ========== */}
      <section className="section">
        <div className="container">
          <ScaleIn>
            <div className="cta">
              <div>
                <div className="eyebrow" style={{ color: '#053d37' }}>
                  Ready to ship?
                </div>
                <h3>Let BBN handle the handoffs.</h3>
                <p style={{ margin: 0, color: '#063d39' }}>
                  Tell us what you are moving, where it is going and which trade
                  support you need.
                </p>
              </div>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <a href="tel:+919654969666" className="btn secondary">
                  <Phone size={17} /> Call BBN
                </a>
                <Link
                  href="/contact"
                  className="btn w-full sm:w-auto"
                  style={{ background: '#052a27', color: '#fff' }}
                >
                  Request a quote <ArrowUpRight size={17} />
                </Link>
              </div>
            </div>
          </ScaleIn>
        </div>
      </section>
    </main>
  );
}
