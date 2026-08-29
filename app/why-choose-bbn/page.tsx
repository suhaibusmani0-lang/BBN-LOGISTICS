'use client';

import Link from 'next/link';
import { Building2, Globe2, Zap, Wallet, UserCheck, ShieldCheck, Check, X } from 'lucide-react';
import { FadeIn, BlurIn, StaggerContainer, StaggerItem } from '@/components/Animations';
import GlowCard from '@/components/GlowCard';
import SectionDivider from '@/components/SectionDivider';
import { usp } from '@/lib/content';

const iconMap = [Building2, Globe2, Zap, Wallet, UserCheck, ShieldCheck];

export default function WhyChooseBbnPage() {
  return (
    <main>
      <section className="pageHero sectionDark">
        <div className="container text-center">
          <BlurIn>
            <span className="eyebrow text-amber-400">Why Choose BBN</span>
            <h1 className="display">Most freight sites stop at movement...</h1>
            <p className="lead mx-auto max-w-2xl mt-4">
              We bridge the gap between moving cargo and navigating the complex web of trade compliance, saving you time, money, and headaches.
            </p>
          </BlurIn>
        </div>
      </section>

      <SectionDivider variant="wave" color="--surface" />

      <section className="section sectionSurface">
        <div className="container">
          <StaggerContainer className="grid g3 gap-8">
            {usp.map((item, idx) => {
              const Icon = iconMap[idx % iconMap.length];
              return (
                <StaggerItem key={idx}>
                  <GlowCard className="h-full p-8 flex flex-col relative overflow-hidden group">
                    <div className="absolute -top-4 -right-4 text-8xl font-black text-slate-800/20 group-hover:text-teal-400/10 transition-colors duration-500">
                      0{idx + 1}
                    </div>
                    <div className="text-teal-400 mb-6 relative z-10">
                      <Icon size={40} />
                    </div>
                    <h3 className="h3 mb-4 relative z-10">{item}</h3>
                    <p className="muted relative z-10">Our commitment to excellence ensures {item.toLowerCase()} for all your shipping needs.</p>
                  </GlowCard>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      <section className="section sectionDark">
        <div className="container max-w-5xl">
          <FadeIn>
            <h2 className="h2 text-center mb-12">BBN vs Traditional Agents</h2>
          </FadeIn>
          
          <div className="cardGlass rounded-2xl overflow-hidden">
            <div className="grid grid-cols-12 bg-slate-900/50 p-6 border-b border-slate-800 font-bold text-lg">
              <div className="col-span-6 md:col-span-8">Feature</div>
              <div className="col-span-3 md:col-span-2 text-center text-teal-400">BBN Logistics</div>
              <div className="col-span-3 md:col-span-2 text-center text-slate-500">Traditional</div>
            </div>
            
            {[
              'Combined freight + customs',
              'Single point of contact',
              'Transparent pricing without hidden fees',
              'DGFT consultancy in-house',
              'Proactive post-clearance support',
              'Tech-enabled tracking & reporting'
            ].map((feature, idx) => (
              <div key={idx} className="grid grid-cols-12 p-6 border-b border-slate-800/50 hover:bg-slate-800/20 transition-colors">
                <div className="col-span-6 md:col-span-8 flex items-center">{feature}</div>
                <div className="col-span-3 md:col-span-2 flex justify-center items-center">
                  <Check className="text-teal-400" size={24} />
                </div>
                <div className="col-span-3 md:col-span-2 flex justify-center items-center">
                  <X className="text-slate-600" size={24} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section sectionSurface text-center cta">
        <div className="container">
          <FadeIn>
            <h2 className="h2 mb-6">Ready to make the switch?</h2>
            <Link href="/contact" className="btn primary">Get a Quote Today</Link>
          </FadeIn>
        </div>
      </section>
    </main>
  );
}
