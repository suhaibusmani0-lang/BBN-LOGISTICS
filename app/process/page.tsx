'use client';

import Link from 'next/link';
import { ClipboardList, ShieldCheck, Ship, FileSearch, CheckCircle2 } from 'lucide-react';
import { FadeIn, BlurIn } from '@/components/Animations';
import SectionDivider from '@/components/SectionDivider';
import { steps } from '@/lib/content';

const iconMap = [ClipboardList, ShieldCheck, Ship, FileSearch, CheckCircle2];

export default function ProcessPage() {
  return (
    <main>
      <section className="pageHero sectionDark">
        <div className="container text-center">
          <BlurIn>
            <span className="eyebrow text-teal-400">Our Process</span>
            <h1 className="display">Seamless From Origin To Destination</h1>
            <p className="lead mx-auto max-w-2xl mt-4">
              We\'ve engineered a transparent, efficient workflow that keeps you informed and your cargo moving without delays.
            </p>
          </BlurIn>
        </div>
      </section>

      <SectionDivider variant="wave" color="--surface" />

      <section className="section sectionSurface">
        <div className="container max-w-4xl">
          <div className="timeline relative pl-8 md:pl-0">
            {/* Timeline vertical line */}
            <div className="absolute left-[39px] md:left-1/2 top-0 bottom-0 w-0.5 bg-slate-800 -translate-x-1/2 hidden md:block"></div>
            
            {steps.map((step, index) => {
              const Icon = iconMap[index % iconMap.length];
              const isEven = index % 2 === 0;
              return (
                <FadeIn key={index} delay={index * 0.2}>
                  <div className={`timelineItem relative mb-16 md:w-1/2 ${isEven ? 'md:pr-12 md:ml-0 md:text-right' : 'md:pl-12 md:ml-auto'}`}>
                    
                    {/* Dot */}
                    <div className="timelineDot absolute left-[-48px] md:left-auto md:right-[-24px] top-0 w-12 h-12 bg-navy border-2 border-teal-400 rounded-full flex items-center justify-center z-10">
                      <span className="text-teal-400 font-bold text-sm">0{index + 1}</span>
                    </div>
                    {/* For odd items on desktop, the dot needs to be on the left of the container */}
                    {!isEven && (
                      <div className="hidden md:flex timelineDot absolute left-[-24px] top-0 w-12 h-12 bg-navy border-2 border-teal-400 rounded-full items-center justify-center z-10">
                        <span className="text-teal-400 font-bold text-sm">0{index + 1}</span>
                      </div>
                    )}

                    <div className="cardGlass p-6 rounded-2xl relative z-0 text-left">
                      <div className={`flex items-center gap-4 mb-4 ${isEven ? 'md:flex-row-reverse' : ''}`}>
                        <div className="p-3 bg-slate-800/50 rounded-xl text-teal-400">
                          <Icon size={24} />
                        </div>
                        <h3 className="h3 m-0">{step}</h3>
                      </div>
                      <p className="muted leading-relaxed">
                        A critical stage in our seamless supply chain process to ensure your cargo moves efficiently and compliantly.
                      </p>
                    </div>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section sectionDark text-center cta">
        <div className="container">
          <FadeIn>
            <h2 className="h2 mb-6">Experience the difference</h2>
            <Link href="/contact" className="btn primary">Start Your Journey</Link>
          </FadeIn>
        </div>
      </section>
    </main>
  );
}
