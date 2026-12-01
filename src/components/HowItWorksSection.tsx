import { motion } from 'motion/react';
import { Check, Mic } from 'lucide-react';
import { HOW_IT_WORKS_STEPS } from '../config/siteConfig';

function StepVisual({ stepIndex }: { stepIndex: number }) {
  if (stepIndex === 0) {
    // Step 01: Voice interaction visual
    return (
      <div className="h-36 rounded-xl bg-[#0b0b0b] border border-white/[0.08] p-4 flex flex-col items-center justify-center gap-3">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1" aria-hidden="true">
            {[10, 18, 12].map((h, i) => (
              <span
                key={i}
                style={{ height: `${h}px` }}
                className="w-[2.5px] rounded-full bg-[#FFD600]/50"
              />
            ))}
          </div>
          <div className="w-11 h-11 rounded-full bg-[#FFD600] text-[#080808] flex items-center justify-center shadow-[0_0_24px_rgba(255,214,0,0.28)]">
            <Mic className="w-5 h-5 stroke-[2.2]" aria-hidden="true" />
          </div>
          <div className="flex items-center gap-1" aria-hidden="true">
            {[12, 18, 10].map((h, i) => (
              <span
                key={i}
                style={{ height: `${h}px` }}
                className="w-[2.5px] rounded-full bg-[#FFD600]/50"
              />
            ))}
          </div>
        </div>
        <p className="text-xs text-white/80">“Where is my Amazon order?”</p>
      </div>
    );
  }

  if (stepIndex === 1) {
    // Step 02: Bol.Do understands intent & context
    return (
      <div className="h-36 rounded-xl bg-[#0b0b0b] border border-white/[0.08] p-4 flex flex-col justify-center gap-2.5">
        <div className="flex items-center justify-between text-xs px-3 py-2 rounded-lg bg-[#141414] border border-white/[0.08]">
          <span className="text-[#A1A1A1]">Intent</span>
          <span className="text-white font-medium">Order status</span>
        </div>
        <div className="flex items-center justify-between text-xs px-3 py-2 rounded-lg bg-[#141414] border border-[#FFD600]/35">
          <span className="text-[#A1A1A1]">Service</span>
          <span className="text-[#FFD600] font-medium">Amazon delivery</span>
        </div>
      </div>
    );
  }

  // Step 03: Conversational response card
  return (
    <div className="h-36 rounded-xl bg-[#0b0b0b] border border-white/[0.08] p-4 flex flex-col justify-between">
      <div className="flex items-center justify-between text-xs">
        <span className="font-display font-semibold text-[#FFD600]">Bol.Do</span>
        <span className="w-5 h-5 rounded-full bg-[#FFD600]/15 text-[#FFD600] flex items-center justify-center">
          <Check className="w-3 h-3 stroke-[2.5]" aria-hidden="true" />
        </span>
      </div>
      <p className="text-xs text-white/95 leading-relaxed">
        Your demo order is out for delivery and arrives by 6:40 PM.
      </p>
      <span className="text-[11px] text-[#A1A1A1]">One conversation · No app switching</span>
    </div>
  );
}

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="py-24 sm:py-32 bg-[#080808] border-t border-white/[0.08]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto space-y-4 mb-16"
        >
          <h2 className="font-display font-bold text-[clamp(2.1rem,4vw,3.4rem)] tracking-[-0.03em] leading-[1.08] text-white text-balance">
            Three steps. <span className="text-[#FFD600]">Zero complications.</span>
          </h2>
          <p className="text-base sm:text-lg text-[#A1A1A1] leading-relaxed">
            Built to feel natural from the very first question.
          </p>
        </motion.div>

        <div className="relative">
          {/* Desktop subtle animated connecting line */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-11 left-[16%] right-[16%] h-px bg-white/10 overflow-hidden"
          >
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformOrigin: 'left' }}
              className="h-full w-full bg-gradient-to-r from-[#FFD600]/20 via-[#FFD600] to-[#FFD600]/20"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {HOW_IT_WORKS_STEPS.map((step, idx) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.14,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative rounded-2xl bg-[#141414] border border-white/10 p-7 flex flex-col justify-between gap-7"
              >
                <div className="flex items-center justify-between">
                  <span className="w-10 h-10 rounded-full bg-[#080808] border border-[#FFD600]/50 text-[#FFD600] font-mono text-xs font-medium tabular-nums flex items-center justify-center relative z-10">
                    {step.number}
                  </span>
                  <span className="text-xs text-[#A1A1A1]">Step {step.number}</span>
                </div>

                <StepVisual stepIndex={idx} />

                <div className="space-y-2">
                  <h3 className="font-display text-xl font-semibold tracking-tight text-white">
                    {step.title}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-[#A1A1A1] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
