import type { Metadata } from 'next';
import { Star } from 'lucide-react';
import SectionDivider from '@/components/SectionDivider';
import GlowCard from '@/components/GlowCard';
import { StaggerContainer, StaggerItem, FadeIn } from '@/components/Animations';

export const metadata: Metadata = {
  title: 'Testimonials',
};

const testimonials = [
  {
    quote: 'BBN cleared our shipment two days faster than our previous agent — and handled the freight too.',
    name: 'Jane Doe',
    company: 'Global Imports Ltd.',
  },
  {
    quote: 'Finally a consultant who explains AEO and MOOWR in plain language.',
    name: 'Rajesh Kumar',
    company: 'Tech Exports India',
  },
  {
    quote: 'One point of contact made our export process much easier to manage.',
    name: 'Sarah Smith',
    company: 'Smith Manufacturing',
  }
];

export default function TestimonialsPage() {
  return (
    <main>
      <section className="pageHero">
        <div className="container text-center">
          <FadeIn>
            <h1 className="display">What clients say.</h1>
          </FadeIn>
        </div>
      </section>

      <SectionDivider variant="tilt" color="var(--navy)" />

      <section className="section sectionDark">
        <div className="container">
          <StaggerContainer className="grid g3">
            {testimonials.map((t, i) => (
              <StaggerItem key={i}>
                <GlowCard className="p-10 h-full flex flex-col">
                  <div 
                    className="text-[56px] leading-none mb-6 font-serif bg-clip-text text-transparent" 
                    style={{ backgroundImage: 'linear-gradient(to right, var(--teal), var(--electric))' }}
                  >
                    &ldquo;
                  </div>
                  <p className="text-[18px] leading-[1.7] text-white mb-8 flex-grow">
                    {t.quote}
                  </p>
                  <hr className="border-[var(--navy2)] my-6" />
                  <div className="flex justify-between items-end">
                    <div>
                      <div className="font-semibold text-white">{t.name}</div>
                      <div className="small muted">{t.company}</div>
                    </div>
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, starIndex) => (
                        <Star key={starIndex} className="w-4 h-4 fill-[var(--amber)] text-[var(--amber)]" />
                      ))}
                    </div>
                  </div>
                </GlowCard>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <FadeIn className="mt-16 text-center">
            <p className="small muted italic">Sample testimonial — replace with approved client details.</p>
          </FadeIn>
        </div>
      </section>
    </main>
  );
}
