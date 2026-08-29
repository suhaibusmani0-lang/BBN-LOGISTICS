import type { Metadata } from 'next';
import Link from 'next/link';
import { Linkedin, ArrowRight } from 'lucide-react';
import SectionDivider from '@/components/SectionDivider';
import GlowCard from '@/components/GlowCard';
import { StaggerContainer, StaggerItem, FadeIn } from '@/components/Animations';

export const metadata: Metadata = {
  title: 'Team',
};

const teamMembers = [
  {
    name: 'Kailash Chander',
    role: 'Founder / Director',
    initials: 'KC',
    desc: 'Leading BBN Logistics with over two decades of expertise in customs clearance and freight management.',
  },
  {
    name: 'Operations Head',
    role: 'Operations',
    initials: 'OH',
    desc: 'Ensuring smooth daily workflows and seamless coordination across all trade lanes.',
  },
  {
    name: 'Customs Filing Lead',
    role: 'Customs',
    initials: 'CF',
    desc: 'Specialist in tariff classifications, ICEGATE filings, and minimizing clearance delays.',
  },
  {
    name: 'Client Relations',
    role: 'Client Experience',
    initials: 'CR',
    desc: 'Dedicated to providing round-the-clock support and real-time updates to our partners.',
  }
];

export default function TeamPage() {
  return (
    <main>
      <section className="pageHero">
        <div className="container text-center">
          <FadeIn>
            <h1 className="display">The people behind every shipment.</h1>
          </FadeIn>
        </div>
      </section>

      <SectionDivider variant="curve" color="var(--navy)" />

      <section className="section sectionDark">
        <div className="container">
          <StaggerContainer className="grid g4">
            {teamMembers.map((member, i) => (
              <StaggerItem key={i}>
                <GlowCard className="p-8 text-center flex flex-col items-center h-full">
                  <div 
                    className="w-[72px] h-[72px] rounded-full flex items-center justify-center mb-6 text-white font-bold text-xl shadow-lg"
                    style={{ background: 'linear-gradient(135deg, var(--teal) 0%, var(--electric) 100%)' }}
                  >
                    {member.initials}
                  </div>
                  <span className="eyebrow mb-2 block">{member.role}</span>
                  <h3 className="h3 mb-4">{member.name}</h3>
                  <p className="muted mb-6 flex-grow">{member.desc}</p>
                  <Link href="#" className="text-[var(--muted)] hover:text-[var(--teal)] transition-colors mt-auto">
                    <Linkedin className="w-5 h-5" />
                  </Link>
                </GlowCard>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <FadeIn className="mt-24 text-center">
            <h2 className="h2 mb-6">Interested in joining?</h2>
            <Link href="/careers" className="btn primary">
              View Careers
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </FadeIn>
        </div>
      </section>
    </main>
  );
}
