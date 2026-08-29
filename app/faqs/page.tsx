import type { Metadata } from 'next';
import Link from 'next/link';
import { Search, ArrowRight } from 'lucide-react';
import SectionDivider from '@/components/SectionDivider';
import { FadeIn, StaggerContainer, StaggerItem } from '@/components/Animations';
import { faqs } from '@/lib/content';

export const metadata: Metadata = {
  title: 'FAQs',
};

export default function FaqsPage() {
  return (
    <main>
      <section className="pageHero">
        <div className="container text-center">
          <FadeIn>
            <h1 className="display">Answers before your first shipment.</h1>
          </FadeIn>
        </div>
      </section>

      <SectionDivider variant="tilt" color="var(--navy)" />

      <section className="section sectionDark">
        <div className="container max-w-[900px]">
          <FadeIn>
            <div className="flex items-center gap-3 justify-center mb-12 text-[var(--teal)] bg-[var(--navy2)] w-max mx-auto px-6 py-3 rounded-full border border-[var(--navy)] shadow-lg">
              <Search className="w-5 h-5" />
              <span className="font-medium">Find answers below</span>
            </div>
          </FadeIn>

          <div className="faqList flex flex-col gap-4">
            <StaggerContainer>
              {faqs.map((faq, i) => (
                <StaggerItem key={i}>
                  <details className="cardGlass p-6 rounded-xl group cursor-pointer [&_summary::-webkit-details-marker]:hidden">
                    <summary className="flex items-center justify-between font-semibold text-lg text-white outline-none">
                      {faq[0]}
                      <span className="text-[var(--teal)] text-2xl transition-transform duration-300 group-open:rotate-45">+</span>
                    </summary>
                    <p className="muted mt-4 pt-4 border-t border-[var(--navy)] leading-relaxed">
                      {faq[1]}
                    </p>
                  </details>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>

          <FadeIn className="mt-20 text-center">
            <h3 className="h3 mb-6">Still have questions?</h3>
            <Link href="/contact" className="btn primary">
              Talk to BBN
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </FadeIn>
        </div>
      </section>
    </main>
  );
}
