'use client';

import Link from 'next/link';
import { Shirt, Pill, Cpu, Car, FlaskConical, ShoppingCart, Globe, Cog } from 'lucide-react';
import { FadeIn, BlurIn, StaggerContainer, StaggerItem } from '@/components/Animations';
import Tilt3DCard from '@/components/Tilt3DCard';
import SectionDivider from '@/components/SectionDivider';
import { industries } from '@/lib/content';

const iconMap: Record<string, any> = {
  Textiles: Shirt,
  Pharma: Pill,
  Electronics: Cpu,
  Automotive: Car,
  Chemicals: FlaskConical,
  FMCG: ShoppingCart,
  'E-commerce': Globe,
  Engineering: Cog,
};

export default function IndustriesPage() {
  return (
    <main>
      <section className="pageHero sectionDark">
        <div className="container text-center">
          <BlurIn>
            <span className="eyebrow text-teal-400">Industries We Serve</span>
            <h1 className="display">Tailored Solutions for Every Sector</h1>
            <p className="lead mx-auto max-w-2xl mt-4">
              We understand that every industry has unique logistics and compliance requirements. Our specialized teams deliver precise solutions for your specific vertical.
            </p>
          </BlurIn>
        </div>
      </section>

      <SectionDivider variant="wave" color="--surface" />

      <section className="section sectionSurface">
        <div className="container">
          <StaggerContainer className="bentoGrid grid g4 gap-6">
            {industries.map((ind, idx) => {
              // Extract the first word for basic icon mapping, or just fallback to Globe
              const firstWord = ind.split(' ')[0].replace('&', '').trim();
              const Icon = iconMap[firstWord] || iconMap[ind] || Globe;
              return (
                <StaggerItem key={idx}>
                  <Tilt3DCard spotlight className="h-full">
                    <div className="p-6 h-full flex flex-col items-start bg-navy2/50 border border-slate-800 rounded-2xl">
                      <div className="p-3 bg-navy rounded-xl mb-4 text-teal-400">
                        <Icon size={32} />
                      </div>
                      <h3 className="h3 mb-3 text-white">{ind}</h3>
                      <p className="muted text-sm leading-relaxed">
                        End-to-end logistics and trade compliance tailored for the {ind} sector.
                      </p>
                    </div>
                  </Tilt3DCard>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      <section className="section sectionDark text-center cta">
        <div className="container">
          <FadeIn>
            <h2 className="h2 mb-6">Don't see your industry?</h2>
            <p className="lead muted mb-8 max-w-2xl mx-auto">
              We handle specialized cargo across all major verticals. Contact us to discuss your specific requirements.
            </p>
            <Link href="/contact" className="btn primary">Contact Our Experts</Link>
          </FadeIn>
        </div>
      </section>
    </main>
  );
}
