import { motion } from 'motion/react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { ANDROID_DOWNLOAD_URL } from '../config/siteConfig';
import { HeroAppScreen } from './PhoneMockup';

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative min-h-screen flex items-center pt-28 pb-20 lg:pt-32 lg:pb-24 overflow-hidden bg-[#080808]"
    >
      {/* Subtle architectural hairline grid accent in top background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_75%_45%,rgba(255,214,0,0.07),transparent_68%)]"
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-10 items-center">
          {/* Left column: Typography & CTAs */}
          <div className="lg:col-span-7 space-y-8">
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="font-display font-bold text-white tracking-[-0.035em] leading-[1.04] text-[clamp(2.65rem,5.4vw,4.75rem)] text-balance"
            >
              Your world.
              <br />
              Just <span className="text-[#FFD600]">one conversation.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="text-lg sm:text-xl text-[#A1A1A1] leading-relaxed max-w-xl"
            >
              Track deliveries, check updates, and manage everyday services without
              switching between apps. Just ask Bol.Do.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-1"
            >
              <a
                href="#voice-demo"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-[#FFD600] text-[#080808] font-display text-[15px] font-semibold tracking-tight hover:bg-[#ffe147] active:scale-[0.98] transition-all duration-200 whitespace-nowrap shrink-0"
              >
                <span>Experience Bol.Do</span>
                <ArrowDownRight className="w-4 h-4 stroke-[2.3]" aria-hidden="true" />
              </a>

              <a
                href={ANDROID_DOWNLOAD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-[#141414] text-white border border-white/15 font-display text-[15px] font-semibold tracking-tight hover:border-[#FFD600]/60 hover:bg-[#1a1a1a] active:scale-[0.98] transition-all duration-200 whitespace-nowrap shrink-0"
              >
                <span>Download Android App</span>
                <ArrowUpRight className="w-4 h-4 stroke-[2]" aria-hidden="true" />
              </a>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.36 }}
              className="text-sm text-[#A1A1A1] tracking-[0.01em] pt-2"
            >
              Your voice. Your language. Your assistant.
            </motion.p>
          </div>

          {/* Right column: Realistic Smartphone Mockup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-center relative"
          >
            {/* Restrained electric-yellow ambient glow behind phone */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] h-[380px] rounded-full bg-[#FFD600]/[0.09] blur-[88px]"
            />

            <div className="relative animate-hero-float">
              <HeroAppScreen />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
