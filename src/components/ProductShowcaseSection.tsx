import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import {
  ConversationScreen,
  ProfileServicesScreen,
  VoiceHomeScreen,
} from './PhoneMockup';

export function ProductShowcaseSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const leftY = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [0, 0] : [26, -26]);
  const centerY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [-12, 12]
  );
  const rightY = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [0, 0] : [30, -22]);

  return (
    <section
      ref={sectionRef}
      className="py-24 sm:py-36 bg-[#080808] border-t border-white/[0.08] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto space-y-4 mb-20"
        >
          <h2 className="font-display font-bold text-[clamp(2.1rem,4vw,3.4rem)] tracking-[-0.03em] leading-[1.08] text-white text-balance">
            Less switching. <span className="text-[#FFD600]">More living.</span>
          </h2>
          <p className="text-base sm:text-lg text-[#A1A1A1] leading-relaxed">
            Built with the same focused black-and-yellow interface across every screen of the
            Bol.Do Android app.
          </p>
        </motion.div>

        {/* Editorial 3-Phone Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-14 lg:gap-8 items-start relative">
          {/* Subtle ambient backdrop behind centerpiece */}
          <div
            aria-hidden="true"
            className="hidden lg:block pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[420px] h-[420px] rounded-full bg-[#FFD600]/[0.06] blur-[110px]"
          />

          {/* Screen 1: Voice Home */}
          <motion.div
            style={{ y: leftY }}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center lg:mt-12"
          >
            <VoiceHomeScreen />
            <div className="mt-6 text-center space-y-1">
              <h3 className="font-display text-base font-semibold text-white">
                Voice home
              </h3>
              <p className="text-sm text-[#A1A1A1]">
                Tap once and ask naturally in your own words.
              </p>
            </div>
          </motion.div>

          {/* Screen 2: Conversational Response (Centerpiece) */}
          <motion.div
            style={{ y: centerY }}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center relative z-10"
          >
            <ConversationScreen />
            <div className="mt-6 text-center space-y-1">
              <h3 className="font-display text-base font-semibold text-white">
                One conversation
              </h3>
              <p className="text-sm text-[#A1A1A1]">
                Follow updates across services without switching screens.
              </p>
            </div>
          </motion.div>

          {/* Screen 3: Profile / Services */}
          <motion.div
            style={{ y: rightY }}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center lg:mt-12"
          >
            <ProfileServicesScreen />
            <div className="mt-6 text-center space-y-1">
              <h3 className="font-display text-base font-semibold text-white">
                Services & controls
              </h3>
              <p className="text-sm text-[#A1A1A1]">
                Clear language preferences and user-controlled mic access.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
