import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import SectionDivider from '@/components/SectionDivider';
import GlowCard from '@/components/GlowCard';
import { StaggerContainer, StaggerItem, FadeIn } from '@/components/Animations';

export const metadata: Metadata = {
  title: 'Trade Updates & Insights',
};

const blogPosts = [
  {
    title: 'ICEGATE Downtime Advisory — What Importers Should Do',
    category: 'Compliance',
    date: '15 Aug 2026',
    description: "Practical steps to ensure your cargo doesn't face demurrage during unexpected ICEGATE server downtimes.",
    featured: true,
  },
  {
    title: 'AEO Certification: A Practical Step-by-Step Overview',
    category: 'DGFT',
    date: '08 Jul 2026',
    description: 'Learn how Authorized Economic Operator status can fast-track your customs clearances and reduce inspection rates.',
    featured: false,
  },
  {
    title: 'EPCG vs Advance Authorization: Which Fits Your Business?',
    category: 'Trade',
    date: '22 Jun 2026',
    description: "A clear comparison of India's top export promotion schemes to help you maximize duty savings.",
    featured: false,
  }
];

export default function BlogPage() {
  return (
    <main>
      <section className="pageHero">
        <div className="container">
          <FadeIn>
            <span className="eyebrow">Trade Updates</span>
            <h1 className="display">Insights for importers and exporters.</h1>
          </FadeIn>
        </div>
      </section>

      <SectionDivider variant="wave" color="var(--navy)" />

      <section className="section sectionDark">
        <div className="container">
          <StaggerContainer className="grid g3">
            {blogPosts.map((post, index) => (
              <StaggerItem 
                key={index} 
                className={post.featured ? 'col-span-1 md:col-span-2' : 'col-span-1'}
              >
                <GlowCard className="h-full flex flex-col items-start p-8">
                  <div className="flex items-center gap-4 mb-6">
                    <span className="pill">{post.category}</span>
                    <span className="small muted">{post.date}</span>
                  </div>
                  <h3 className="h3 mb-4">{post.title}</h3>
                  <p className="muted mb-8 flex-grow">{post.description}</p>
                  <Link href="#" className="btn ghost group mt-auto">
                    Read more 
                    <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                  </Link>
                </GlowCard>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <FadeIn className="mt-16 text-center">
            <p className="small muted italic">Connect this content-ready page to MDX or a CMS before launch.</p>
          </FadeIn>
        </div>
      </section>
    </main>
  );
}
