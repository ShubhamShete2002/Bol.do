import { motion } from 'motion/react';
import {
  Globe,
  MessageSquare,
  Mic,
  Shield,
  Sliders,
  Waypoints,
} from 'lucide-react';
import { FEATURES } from '../config/siteConfig';

const FEATURE_ICONS: Record<string, typeof Mic> = {
  'voice-first': Mic,
  multilingual: Globe,
  'one-conversation': MessageSquare,
  'contextual-intelligence': Waypoints,
  'simple-experience': Sliders,
  'privacy-conscious': Shield,
};

function FeatureVisualAccent({ id }: { id: string }) {
  if (id === 'voice-first') {
    const heights = [12, 22, 34, 18, 40, 26, 36, 16, 28, 14];
    return (
      <div
        aria-hidden="true"
        className="mt-8 pt-6 border-t border-white/[0.07] flex items-center justify-between gap-4"
      >
        <div className="flex items-center gap-1.5 h-10">
          {heights.map((h, i) => (
            <span
              key={i}
              style={{ height: `${h}px` }}
              className={`w-[3px] rounded-full ${
                i === 4 || i === 6 ? 'bg-[#FFD600]' : 'bg-white/25'
              }`}
            />
          ))}
        </div>
        <span className="text-xs text-[#A1A1A1] whitespace-nowrap">
          Natural voice input
        </span>
      </div>
    );
  }

  if (id === 'multilingual') {
    return (
      <div
        aria-hidden="true"
        className="mt-8 pt-6 border-t border-white/[0.07] flex items-center gap-4 text-sm text-white/75"
      >
        <span>English</span>
        <span className="text-white/20">·</span>
        <span>हिन्दी</span>
        <span className="text-white/20">·</span>
        <span>മലയാളം</span>
        <span className="text-white/20">·</span>
        <span>मराठी</span>
      </div>
    );
  }

  if (id === 'contextual-intelligence') {
    return (
      <div
        aria-hidden="true"
        className="mt-8 pt-6 border-t border-white/[0.07] grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs"
      >
        <div className="rounded-xl bg-[#0b0b0b] border border-white/[0.08] px-3.5 py-2.5 text-white/80">
          “Where is my Amazon order?”
        </div>
        <div className="rounded-xl bg-[#0b0b0b] border border-[#FFD600]/35 px-3.5 py-2.5 text-[#FFD600]">
          “When will it arrive?” → 6:30 PM
        </div>
      </div>
    );
  }

  return null;
}

export function FeaturesSection() {
  return (
    <section
      id="features"
      className="py-24 sm:py-32 bg-[#080808] border-t border-white/[0.08]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl space-y-4 mb-16"
        >
          <h2 className="font-display font-bold text-[clamp(2.1rem,4vw,3.4rem)] tracking-[-0.03em] leading-[1.08] text-white text-balance">
            Designed around <span className="text-[#FFD600]">the way you live.</span>
          </h2>
          <p className="text-base sm:text-lg text-[#A1A1A1] leading-relaxed">
            Simple on the surface, thoughtful in every interaction underneath.
          </p>
        </motion.div>

        {/* Asymmetric 12-column Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {FEATURES.map((feature, idx) => {
            const Icon = FEATURE_ICONS[feature.id] || Mic;
            return (
              <motion.article
                key={feature.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.6,
                  delay: (idx % 3) * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`${feature.spanClass} group rounded-2xl bg-[#141414] border border-white/10 p-7 sm:p-8 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:border-white/20`}
              >
                <div>
                  <div className="w-11 h-11 rounded-xl bg-[#080808] border border-white/10 flex items-center justify-center text-[#FFD600] mb-7 group-hover:border-[#FFD600]/45 transition-colors duration-200">
                    <Icon className="w-5 h-5 stroke-[1.8]" aria-hidden="true" />
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-white mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-[15px] sm:text-base text-[#A1A1A1] leading-relaxed max-w-lg">
                    {feature.description}
                  </p>
                </div>

                <FeatureVisualAccent id={feature.id} />
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
