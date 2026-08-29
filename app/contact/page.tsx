import { Metadata } from 'next';
import { Phone, Mail, MapPin, Linkedin, Instagram } from 'lucide-react';
import { FadeIn, BlurIn } from '@/components/Animations';
import GlowCard from '@/components/GlowCard';
import SectionDivider from '@/components/SectionDivider';
import LeadForm from '@/components/LeadForm';

export const metadata: Metadata = {
  title: 'Contact Us | BBN Logistics',
  description: 'Get in touch with BBN Logistics for freight, customs, and DGFT consultancy services.',
};

export default function ContactPage() {
  return (
    <main>
      <section className="pageHero sectionDark">
        <div className="container text-center">
          <BlurIn>
            <span className="eyebrow text-teal-400">Contact Us</span>
            <h1 className="display">Let's Talk Logistics</h1>
            <p className="lead mx-auto max-w-2xl mt-4">
              Whether you need a quick quote or a comprehensive supply chain review, our experts are ready to help.
            </p>
          </BlurIn>
        </div>
      </section>

      <SectionDivider variant="wave" color="--surface" />

      <section className="section sectionSurface">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-24">
            
            {/* Left Column: Contact Info */}
            <div>
              <FadeIn>
                <GlowCard className="p-8 mb-8">
                  <h3 className="h3 mb-6">Registered Office</h3>
                  <div className="contactStack space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="contactIcon p-3 bg-slate-800 rounded-lg text-teal-400">
                        <MapPin size={24} />
                      </div>
                      <div>
                        <p className="font-semibold text-white">BBN Logistics & Consultancy</p>
                        <p className="muted">Mahendragarh, Haryana, India</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="contactIcon p-3 bg-slate-800 rounded-lg text-teal-400">
                        <Phone size={24} />
                      </div>
                      <div>
                        <a href="tel:+919654969666" className="text-white hover:text-teal-400 transition-colors">
                          +91 96549 69666
                        </a>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="contactIcon p-3 bg-slate-800 rounded-lg text-teal-400">
                        <Mail size={24} />
                      </div>
                      <div>
                        <a href="mailto:kailash@bbnlogistics.com" className="text-white hover:text-teal-400 transition-colors">
                          kailash@bbnlogistics.com
                        </a>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-8 pt-8 border-t border-slate-800 flex gap-4">
                    <a href="#" className="p-3 bg-slate-800 rounded-lg text-slate-400 hover:text-teal-400 transition-colors">
                      <Linkedin size={20} />
                    </a>
                    <a href="#" className="p-3 bg-slate-800 rounded-lg text-slate-400 hover:text-teal-400 transition-colors">
                      <Instagram size={20} />
                    </a>
                  </div>
                </GlowCard>

                <div className="trustStrip flex flex-wrap gap-4 mt-8">
                  <div className="trustChip px-4 py-2 bg-navy2 rounded-full border border-slate-800 text-sm muted flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-teal-400"></span>
                    GSTIN: 06AUTPC9435C1ZK
                  </div>
                  <div className="trustChip px-4 py-2 bg-navy2 rounded-full border border-slate-800 text-sm muted flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-amber-400"></span>
                    Proprietorship: Kailash Chander
                  </div>
                </div>
              </FadeIn>
            </div>

            {/* Right Column: Lead Form */}
            <div>
              <FadeIn delay={0.2}>
                <GlowCard className="p-8">
                  <h3 className="h3 mb-2">Send an Enquiry</h3>
                  <p className="muted mb-6">Fill out the form below and we\'ll get back to you within 24 hours.</p>
                  
                  <LeadForm />
                  
                  <div className="mt-8 pt-6 border-t border-slate-800">
                    <p className="text-sm muted mb-4">I\'m interested in:</p>
                    <div className="flex flex-wrap gap-2">
                      <span className="px-3 py-1 bg-slate-800 rounded-full text-xs text-slate-300 border border-slate-700">Freight Quote</span>
                      <span className="px-3 py-1 bg-slate-800 rounded-full text-xs text-slate-300 border border-slate-700">Customs Clearance</span>
                      <span className="px-3 py-1 bg-slate-800 rounded-full text-xs text-slate-300 border border-slate-700">DGFT Consultancy</span>
                    </div>
                  </div>
                </GlowCard>
              </FadeIn>
            </div>

          </div>
        </div>
      </section>
    </main>
  );
}
