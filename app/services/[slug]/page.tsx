import { notFound } from 'next/navigation';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { serviceData } from '@/lib/content';
import LeadForm from '@/components/LeadForm';
import SectionDivider from '@/components/SectionDivider';
import GlowCard from '@/components/GlowCard';
import { FadeIn, StaggerContainer, StaggerItem } from '@/components/Animations';

export function generateStaticParams() {
  return Object.keys(serviceData).map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const service = serviceData[resolvedParams.slug as keyof typeof serviceData];
  if (!service) return { title: 'Service Not Found' };
  return { title: service.title };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const service = serviceData[resolvedParams.slug as keyof typeof serviceData];

  if (!service) {
    notFound();
  }

  // Find next service for CTA
  const serviceKeys = Object.keys(serviceData);
  const currentIndex = serviceKeys.indexOf(resolvedParams.slug);
  const nextServiceKey = serviceKeys[(currentIndex + 1) % serviceKeys.length];
  const nextService = serviceData[nextServiceKey as keyof typeof serviceData];

  return (
    <main>
      <section className="pageHero">
        <div className="container">
          <FadeIn>
            <span className="eyebrow block mb-4">Service pillar</span>
            <h1 className="display mb-6">{service.title}</h1>
            <p className="lead max-w-3xl">{service.desc}</p>
          </FadeIn>
        </div>
      </section>

      <SectionDivider variant="curve" color="var(--navy)" />

      <section className="section sectionDark">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Column - Service Features */}
            <div className="lg:col-span-8">
              <StaggerContainer className="flex flex-col gap-6">
                {service.items.map((feature, i) => (
                  <StaggerItem key={i}>
                    <GlowCard className="p-8 flex gap-6 items-start">
                      <div className="icon shrink-0 text-[var(--teal)] bg-[var(--navy2)] p-3 rounded-xl">
                        <CheckCircle2 className="w-8 h-8" />
                      </div>
                      <div>
                        <h3 className="h3 mb-3">{feature[0]}</h3>
                        <p className="muted leading-relaxed">{feature[1]}</p>
                      </div>
                    </GlowCard>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </div>

            {/* Right Column - Sticky Form */}
            <div className="lg:col-span-4 sticky top-32">
              <FadeIn>
                <GlowCard className="p-8">
                  <span className="eyebrow block mb-2 text-[var(--teal)]">Get started</span>
                  <h3 className="h3 mb-8">Tell us what you need moved or cleared.</h3>
                  <LeadForm />
                </GlowCard>
              </FadeIn>
            </div>
            
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="section sectionSurface">
        <div className="container text-center">
          <FadeIn>
            <h2 className="h2 mb-8">Explore our other services</h2>
            <Link href={`/services/${nextServiceKey}`} className="btn ghost text-xl">
              {nextService.title}
              <ArrowRight className="w-6 h-6 ml-3" />
            </Link>
          </FadeIn>
        </div>
      </section>
    </main>
  );
}
