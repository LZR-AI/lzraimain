import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Navigation } from './components/Navigation';
import { ActivityFeed } from './components/ActivityFeed';
import { FeatureCard } from './components/FeatureCard';
import { BenefitCard } from './components/BenefitCard';
import { ProcessStepCard } from './components/ProcessStepCard';
import { useScrollPosition } from './hooks/useScrollPosition';
import { useScrollAnimation } from './hooks/useScrollAnimation';
import {
  ACTIVITY_FEED_ITEMS,
  FEATURES,
  BENEFITS,
  PROCESS_STEPS,
  PRICING_FEATURES,
} from './constants';

function App() {
  const isScrolled = useScrollPosition(20);
  useScrollAnimation();

  return (
    <div className="min-h-screen bg-[#0B0B0B] text-[#E0E0E0] noise-texture">
      <Navigation isScrolled={isScrolled} />

      <main>
        <section className="relative pt-40 pb-32 px-6 overflow-hidden gradient-mesh">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0B0B0B]/50 to-[#0B0B0B]"></div>

          <div className="max-w-7xl mx-auto relative z-10">
            <div className="grid lg:grid-cols-2 gap-20 items-center">
              <div>
                <h1 className="text-6xl lg:text-7xl font-extrabold text-white leading-[1.1] mb-8 animate-fade-in-up">
                  Stop Missing Work. <span className="text-gradient">Let the System Book It.</span>
                </h1>
                <p className="text-xl text-[#B0B0B0] mb-12 leading-relaxed animate-fade-in-up animate-delay-100">
                  Your AI handles enquiries, qualifies leads, and books jobs while you're on-site or offline.
                </p>
                <div className="flex flex-wrap gap-4 animate-fade-in-up animate-delay-200">
                  <a
                    href="#demos"
                    className="group px-10 py-5 bg-[#C62828] text-white font-semibold rounded-lg hover:bg-[#B71C1C] transition-all duration-300 inline-flex items-center gap-3 glow-red hover:glow-red-lg hover:scale-105 premium-shadow-lg"
                  >
                    View Live Demos
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                  </a>
                  <a
                    href="#contact"
                    className="group px-10 py-5 border-2 border-[#2a2a2a] text-white font-semibold rounded-lg hover:border-[#C62828] hover:bg-[#C62828]/10 transition-all duration-300 backdrop-blur-sm premium-shadow"
                  >
                    Book a Call
                  </a>
                </div>
              </div>

              <ActivityFeed items={ACTIVITY_FEED_ITEMS} />
            </div>
          </div>
        </section>

        <section className="section-divider py-28 px-6 relative">
          <div className="max-w-5xl mx-auto text-center">
            <h2 className="scroll-animate text-4xl font-bold text-white mb-8 tracking-tight">
              Built for Service Businesses
            </h2>
            <p className="scroll-animate text-xl text-[#B0B0B0] leading-relaxed max-w-3xl mx-auto mb-6 animate-delay-100">
              Roofers. Valeters. Plumbers. Electricians. Cleaners.
              <br />
              If you rely on calls, forms, or DMs to make money — this replaces the weak link.
            </p>
            <p className="scroll-animate text-xl text-[#B0B0B0] leading-relaxed max-w-3xl mx-auto animate-delay-200">
              Built around your workflow. Not a recycled chatbot.
              <br />
              Everything is built around how you take jobs on, quote, and follow up.
            </p>
          </div>
        </section>

        <section className="py-32 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8">
              {FEATURES.map((feature, index) => (
                <FeatureCard key={feature.title} {...feature} index={index} />
              ))}
            </div>
          </div>
        </section>

        <section id="demos" className="section-divider py-32 px-6 relative">
          <div className="max-w-7xl mx-auto">
            <h2 className="scroll-animate text-5xl font-bold text-white mb-16 text-center tracking-tight">
              See It Working
            </h2>

            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              <a
                href="/valeters"
                className="scroll-animate animate-delay-100 glass-card rounded-2xl p-10 hover:scale-[1.03] transition-all duration-500 group premium-shadow-lg border-gradient relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#C62828]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <h3 className="text-3xl font-semibold text-white mb-4 relative z-10">Car Valeting</h3>
                <p className="text-[#B0B0B0] mb-8 text-lg leading-relaxed relative z-10">
                  Booking assistant that handles quotes, packages, and appointments.
                </p>
                <div className="flex items-center gap-3 text-[#C62828] group-hover:gap-4 transition-all font-semibold relative z-10">
                  View Valeters Demo
                  <ArrowRight className="w-5 h-5" aria-hidden="true" />
                </div>
              </a>

              <a
                href="/roofing"
                className="scroll-animate animate-delay-200 glass-card rounded-2xl p-10 hover:scale-[1.03] transition-all duration-500 group premium-shadow-lg border-gradient relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#C62828]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <h3 className="text-3xl font-semibold text-white mb-4 relative z-10">Roofing</h3>
                <p className="text-[#B0B0B0] mb-8 text-lg leading-relaxed relative z-10">
                  Lead intake that qualifies jobs and books site surveys.
                </p>
                <div className="flex items-center gap-3 text-[#C62828] group-hover:gap-4 transition-all font-semibold relative z-10">
                  View Roofing Demo
                  <ArrowRight className="w-5 h-5" aria-hidden="true" />
                </div>
              </a>

              <div className="scroll-animate animate-delay-300 glass-card rounded-2xl p-10 opacity-60 md:col-span-2 premium-shadow text-center">
                <h3 className="text-3xl font-semibold text-white mb-4">More Trades Coming</h3>
                <p className="text-[#B0B0B0] text-lg">New demos released as we build them.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="section-divider py-32 px-6">
          <div className="max-w-7xl mx-auto">
            <h2 className="scroll-animate text-5xl font-bold text-white mb-16 text-center tracking-tight">
              Why Trades Use This
            </h2>

            <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
              {BENEFITS.map((benefit, index) => (
                <BenefitCard
                  key={benefit}
                  benefit={benefit}
                  index={index}
                  isFullWidth={index === BENEFITS.length - 1}
                />
              ))}
            </div>
          </div>
        </section>

        <section className="section-divider py-32 px-6 relative">
          <div className="max-w-6xl mx-auto">
            <h2 className="scroll-animate text-5xl font-bold text-white mb-20 text-center tracking-tight">
              How It Works
            </h2>

            <div className="grid md:grid-cols-3 gap-12">
              {PROCESS_STEPS.map((step, index) => (
                <ProcessStepCard key={step.number} {...step} index={index} />
              ))}
            </div>
          </div>
        </section>

        <section id="pricing" className="section-divider py-32 px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="scroll-animate text-5xl font-bold text-white mb-16 text-center tracking-tight">
              Pricing
            </h2>

            <div className="scroll-animate glass-card rounded-2xl p-12 mb-6 premium-shadow-lg animate-delay-100">
              <h3 className="text-3xl font-bold text-[#C62828] mb-6 text-center">
                Custom AI System Build
              </h3>

              <div className="text-center mb-3">
                <p className="text-4xl font-bold text-white mb-2">Setup from £750</p>
                <p className="text-xl text-[#B0B0B0]">Running costs from £49/month</p>
              </div>

              <p className="text-center text-[#B0B0B0] text-lg mb-10 pb-8 border-b border-gray-700/50">
                Built around how you take enquiries, quote, and book jobs.
              </p>

              <ul className="space-y-3" role="list">
                {PRICING_FEATURES.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#C62828] flex-shrink-0 mt-0.5" aria-hidden="true" />
                    <span className="text-[#B0B0B0] text-base">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="scroll-animate text-center text-[#B0B0B0] text-sm mb-8 animate-delay-200">
              This pricing applies to full custom systems. Trade starter builds are scoped separately.
            </p>

            <div className="text-center">
              <a
                href="#contact"
                className="scroll-animate animate-delay-300 group inline-flex items-center gap-3 px-12 py-5 bg-[#C62828] text-white font-semibold text-lg rounded-lg hover:bg-[#B71C1C] transition-all duration-300 glow-red hover:glow-red-lg hover:scale-105 premium-shadow-lg"
              >
                Book a Call
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <section id="contact" className="section-divider py-40 px-6 relative gradient-mesh">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="scroll-animate text-5xl font-bold text-white mb-12 tracking-tight">
              Ready to Stop Losing Leads?
            </h2>
            <div className="scroll-animate flex flex-wrap gap-6 justify-center animate-delay-100">
              <a
                href="#demos"
                className="group px-12 py-5 bg-[#C62828] text-white font-semibold text-lg rounded-lg hover:bg-[#B71C1C] transition-all duration-300 inline-flex items-center gap-3 glow-red hover:glow-red-lg hover:scale-105 premium-shadow-lg"
              >
                View Live Demos
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
              </a>
              <a
                href="mailto:hello@lzr.ai"
                className="group px-12 py-5 border-2 border-[#2a2a2a] text-white font-semibold text-lg rounded-lg hover:border-[#C62828] hover:bg-[#C62828]/10 transition-all duration-300 backdrop-blur-sm premium-shadow"
              >
                Book a Call
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#1a1a1a] py-12 px-6 bg-[#0B0B0B]/50 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-white font-semibold text-lg">LZR.AI Systems</div>
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap gap-10 text-sm text-[#B0B0B0]">
              <li>
                <a href="/" className="hover:text-white transition-colors duration-300">
                  Home
                </a>
              </li>
              <li>
                <a href="#demos" className="hover:text-white transition-colors duration-300">
                  Demos
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors duration-300">
                  Contact
                </a>
              </li>
              <li>
                <a href="/privacy" className="hover:text-white transition-colors duration-300">
                  Privacy
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </footer>
    </div>
  );
}

export default App;
