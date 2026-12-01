import { motion } from 'motion/react';
import { Layers, RefreshCw, Search } from 'lucide-react';
import { PROBLEM_CARDS } from '../config/siteConfig';

const ICONS = [Layers, Search, RefreshCw];

export function ProblemSection() {
  return (
    <section
      id="product"
      className="py-24 sm:py-32 bg-[#111111] border-t border-white/[0.08]"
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
            Too many apps.
            <br />
            <span className="text-[#A1A1A1]">Too much switching.</span>
          </h2>
          <p className="text-base sm:text-lg text-[#A1A1A1] leading-relaxed">
            Checking everyday updates shouldn&apos;t require opening four different apps
            just to find one answer.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PROBLEM_CARDS.map((card, idx) => {
            const Icon = ICONS[idx];
            return (
              <motion.article
                key={card.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group rounded-2xl bg-[#141414] border border-white/10 p-8 flex flex-col justify-between min-h-[260px] transition-all duration-200 hover:-translate-y-1 hover:border-white/20"
              >
                <div className="flex items-center justify-between mb-10">
                  <div className="w-11 h-11 rounded-xl bg-[#080808] border border-white/10 flex items-center justify-center text-[#FFD600] group-hover:border-[#FFD600]/45 transition-colors duration-200">
                    <Icon className="w-5 h-5 stroke-[1.8]" aria-hidden="true" />
                  </div>
                  <span className="font-mono text-xs tabular-nums text-[#A1A1A1]">
                    {card.index}
                  </span>
                </div>

                <div className="space-y-3">
                  <h3 className="font-display text-xl font-semibold tracking-tight text-white">
                    {card.title}
                  </h3>
                  <p className="text-base text-white/90 font-medium leading-snug">
                    {card.description}
                  </p>
                  <p className="text-sm text-[#A1A1A1] leading-relaxed pt-1">
                    {card.caption}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
