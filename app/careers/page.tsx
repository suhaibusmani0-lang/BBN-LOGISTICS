import type { Metadata } from 'next';
import { Globe2, Users, TrendingUp, Shield, Heart, Rocket } from 'lucide-react';
import SectionDivider from '@/components/SectionDivider';
import GlowCard from '@/components/GlowCard';
import { FadeIn, StaggerContainer, StaggerItem } from '@/components/Animations';

export const metadata: Metadata = {
  title: 'Careers',
};

const benefits = [
  { icon: Globe2, title: 'Global Exposure', desc: 'Work with international trade partners' },
  { icon: Users, title: 'Small Team, Big Impact', desc: 'Every role matters' },
  { icon: TrendingUp, title: 'Growth Opportunities', desc: 'Learn customs, freight, and compliance' },
  { icon: Shield, title: 'Compliance Focus', desc: 'Work in a regulation-first environment' },
  { icon: Heart, title: 'Supportive Culture', desc: 'Collaborative and transparent' },
  { icon: Rocket, title: 'Innovation', desc: 'Help digitize trade workflows' },
];

export default function CareersPage() {
  return (
    <main>
      <section className="pageHero">
        <div className="container text-center">
          <FadeIn>
            <h1 className="display max-w-4xl mx-auto">
              Join a team that moves cargo and clears compliance — together.
            </h1>
          </FadeIn>
        </div>
      </section>

      <SectionDivider variant="wave" color="var(--navy)" />

      <section className="section sectionDark">
        <div className="container">
          <FadeIn>
            <h2 className="h2 text-center mb-16">Build the next generation of trade operations.</h2>
          </FadeIn>
          
          <StaggerContainer className="grid g3 mb-24">
            {benefits.map((b, i) => (
              <StaggerItem key={i}>
                <div className="cardGlass p-8 h-full">
                  <div className="icon mb-6 bg-[var(--navy2)] text-[var(--teal)] p-3 rounded-lg inline-block">
                    <b.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3">{b.title}</h3>
                  <p className="muted">{b.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <FadeIn>
            <div className="max-w-2xl mx-auto">
              <GlowCard className="p-8 md:p-12">
                <span className="eyebrow block text-center mb-4">Apply Now</span>
                <h2 className="h2 text-center mb-8">Start your journey with BBN</h2>
                <form className="form flex flex-col gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-white">Full Name</label>
                    <input type="text" className="input" placeholder="Jane Doe" required />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-white">Email Address</label>
                    <input type="email" className="input" placeholder="jane@example.com" required />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-white">Role of Interest</label>
                    <input type="text" className="input" placeholder="e.g. Customs Expert" required />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-white">Short Introduction</label>
                    <textarea className="input min-h-[120px] py-3" placeholder="Tell us about yourself..." required></textarea>
                  </div>
                  <button type="submit" className="btn primary w-full mt-4">
                    Send application
                  </button>
                </form>
              </GlowCard>
            </div>
          </FadeIn>
        </div>
      </section>
    </main>
  );
}
