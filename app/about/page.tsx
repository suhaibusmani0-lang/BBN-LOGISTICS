import { Metadata } from 'next';
import Link from 'next/link';
import { Building2, FileCheck, Globe, Shield, Zap } from 'lucide-react';
import { FadeIn, StaggerContainer, StaggerItem, BlurIn } from '@/components/Animations';
import GlowCard from '@/components/GlowCard';
import SectionDivider from '@/components/SectionDivider';
import AnimatedCounter from '@/components/AnimatedCounter';

export const metadata: Metadata = {
  title: 'About Us | BBN Logistics',
  description: 'Learn about BBN Logistics, solving the freight and compliance gap with speed and transparent pricing.',
};

export default function AboutPage() {
  return (
    <main>
      <section className="pageHero sectionDark">
        <div className="container">
          <BlurIn>
            <span className="eyebrow">Our Story</span>
            <h1 className="display">Bridging the Gap Between Freight and Compliance</h1>
            <p className="lead">
              At BBN Logistics, we recognized that moving cargo is only half the battle. Our mission is to seamlessly integrate freight movement with trade compliance, ensuring your business never faces unnecessary delays.
            </p>
          </BlurIn>
        </div>
      </section>

      <SectionDivider variant="wave" color="--surface" />

      <section className="section sectionSurface">
        <div className="container">
          <StaggerContainer className="grid g2">
            <StaggerItem>
              <GlowCard className="cardGlass">
                <div className="p-8">
                  <div className="icon mb-4"><Globe size={32} className="text-teal-400" /></div>
                  <h2 className="h3">Our Mission</h2>
                  <p className="muted">
                    To deliver uncompromised speed and transparency in global logistics by merging expert freight forwarding with in-house customs and DGFT compliance, creating a single point of accountability for our clients.
                  </p>
                </div>
              </GlowCard>
            </StaggerItem>
            <StaggerItem>
              <GlowCard className="cardGlass">
                <div className="p-8">
                  <div className="icon mb-4"><Zap size={32} className="text-amber-400" /></div>
                  <h2 className="h3">Our Vision</h2>
                  <p className="muted">
                    To be the leading, most trusted logistics partner in India that redefines the standards of international trade by making it simpler, faster, and completely transparent for businesses of all sizes.
                  </p>
                </div>
              </GlowCard>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>

      <section className="section sectionDark">
        <div className="container">
          <FadeIn>
            <h2 className="h2 text-center mb-8">Our Core Values</h2>
            <div className="pills flex flex-wrap justify-center gap-4">
              <div className="pill"><Shield className="inline mr-2" size={16} /> Compliance First</div>
              <div className="pill"><FileCheck className="inline mr-2" size={16} /> Transparent Pricing</div>
              <div className="pill"><Zap className="inline mr-2" size={16} /> Speed</div>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="section sectionSurface">
        <div className="container">
          <FadeIn>
            <h2 className="h2 text-center mb-12">By The Numbers & Credentials</h2>
          </FadeIn>
          <StaggerContainer className="grid g4 statsRow">
            <StaggerItem>
              <div className="statCard text-center p-6 cardGlass rounded-xl">
                <h3 className="h3 mb-2">Proprietorship</h3>
                <p className="muted">Kailash Chander</p>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="statCard text-center p-6 cardGlass rounded-xl">
                <h3 className="h3 mb-2">GSTIN</h3>
                <p className="muted font-mono text-sm">06AUTPC9435C1ZK</p>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="statCard text-center p-6 cardGlass rounded-xl">
                <Building2 size={32} className="mx-auto mb-2 text-teal-400" />
                <h3 className="h3 mb-2">Head Office</h3>
                <p className="muted">Mahendragarh, Haryana</p>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="statCard text-center p-6 cardGlass rounded-xl">
                <Shield size={32} className="mx-auto mb-2 text-electric-400" />
                <h3 className="h3 mb-2">Credentials</h3>
                <p className="muted">CHA / AEO Certified</p>
              </div>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>

      <section className="section sectionDark cta">
        <div className="container text-center">
          <FadeIn>
            <h2 className="h2 mb-4">Ready to upgrade your logistics?</h2>
            <p className="lead muted mb-8">Experience transparent, compliant, and fast freight forwarding.</p>
            <Link href="/contact" className="btn primary">Get in Touch</Link>
          </FadeIn>
        </div>
      </section>
    </main>
  );
}
