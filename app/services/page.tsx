import { Metadata } from 'next';
import Link from 'next/link';
import { FadeIn, BlurIn } from '@/components/Animations';
import SectionDivider from '@/components/SectionDivider';
import ServiceCard from '@/components/ServiceCard';
import { steps } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Services | BBN Logistics',
  description: 'Explore our comprehensive logistics, customs clearance, and DGFT compliance services.',
};

export default function ServicesPage() {
  return (
    <main>
      <section className="pageHero sectionDark">
        <div className="container text-center">
          <BlurIn>
            <span className="eyebrow">Services</span>
            <h1 className="display">One team for the full shipment journey.</h1>
            <p className="lead mx-auto max-w-2xl mt-4">
              From global freight forwarding to intricate customs clearance and DGFT trade compliance, we manage every step of your cargo\'s journey under one roof.
            </p>
          </BlurIn>
        </div>
      </section>

      <SectionDivider variant="wave" color="--surface" />

      <section className="section sectionSurface">
        <div className="container">
          <div className="grid g2 mb-16">
            <FadeIn>
              <ServiceCard />
            </FadeIn>
            <FadeIn delay={0.2}>
              <ServiceCard customs />
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="section sectionDark">
        <div className="container">
          <FadeIn>
            <h2 className="h2 text-center mb-12">How It Works</h2>
          </FadeIn>
          <div className="numberList max-w-3xl mx-auto space-y-8">
            {steps.map((step, index) => (
              <FadeIn key={index} delay={index * 0.1}>
                <div className="numberItem cardGlass" style={{ padding: '24px', borderRadius: '16px' }}>
                  <b>0{index + 1}</b>
                  <div>
                    <strong style={{ fontSize: 18, color: '#e0ecf6' }}>{step}</strong>
                    <p className="muted" style={{ margin: '6px 0 0' }}>Ensure compliance and swift movement at every stage of the shipment lifecycle.</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="section sectionSurface cta text-center">
        <div className="container">
          <FadeIn>
            <h2 className="h2 mb-6">Need a customized logistics solution?</h2>
            <Link href="/contact" className="btn primary">Request a Quote</Link>
          </FadeIn>
        </div>
      </section>
    </main>
  );
}
