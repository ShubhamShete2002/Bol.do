import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { MULTILINGUAL_EXAMPLES } from '../config/siteConfig';

export function MultilingualSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [userSelected, setUserSelected] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || userSelected) return;
    const interval = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % MULTILINGUAL_EXAMPLES.length);
    }, 3800);
    return () => window.clearInterval(interval);
  }, [prefersReducedMotion, userSelected]);

  const current = MULTILINGUAL_EXAMPLES[activeIndex];

  const handleSelectLanguage = (index: number) => {
    setActiveIndex(index);
    setUserSelected(true);
  };

  return (
    <section className="py-24 sm:py-32 bg-[#111111] border-t border-white/[0.08]">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto space-y-4 mb-14"
        >
          <h2 className="font-display font-bold text-[clamp(2.1rem,4vw,3.4rem)] tracking-[-0.03em] leading-[1.08] text-white text-balance">
            Your language.
            <br />
            <span className="text-[#FFD600]">Your conversation.</span>
          </h2>
          <p className="text-base sm:text-lg text-[#A1A1A1] leading-relaxed">
            Designed for how people actually speak every day across India.
          </p>
        </motion.div>

        {/* Animated Typography Stage */}
        <div className="rounded-3xl bg-[#080808] border border-white/10 px-6 py-12 sm:px-12 sm:py-16 text-center">
          {/* Interactive Language Tabs */}
          <div
            role="tablist"
            aria-label="Supported languages"
            className="inline-flex flex-wrap items-center justify-center gap-1.5 p-1.5 rounded-xl bg-[#141414] border border-white/10 mb-12"
          >
            {MULTILINGUAL_EXAMPLES.map((lang, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={lang.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => handleSelectLanguage(index)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#FFD600] text-[#080808] font-semibold'
                      : 'text-[#A1A1A1] hover:text-white'
                  }`}
                >
                  {lang.label}
                </button>
              );
            })}
          </div>

          {/* Animated Phrase Display */}
          <div className="min-h-[170px] sm:min-h-[190px] flex flex-col items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-4 max-w-3xl"
              >
                <p className="text-xs text-[#FFD600] tracking-wide">
                  {current.label} · {current.nativeLabel}
                </p>

                <p className="font-display font-bold text-[clamp(1.85rem,4.2vw,3.35rem)] tracking-[-0.025em] leading-[1.2] text-white">
                  “{current.phrase}”
                </p>

                {current.romanized && (
                  <p className="text-sm text-[#A1A1A1]">{current.romanized}</p>
                )}

                <p className="pt-3 text-sm sm:text-[15px] text-white/75 max-w-xl mx-auto leading-relaxed">
                  {current.reply}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Quiet overview row of all four phrases */}
          <div className="mt-12 pt-8 border-t border-white/[0.08] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-left">
            {MULTILINGUAL_EXAMPLES.map((lang, idx) => (
              <button
                key={lang.id}
                type="button"
                onClick={() => handleSelectLanguage(idx)}
                className={`p-4 rounded-xl border transition-all duration-200 text-left cursor-pointer ${
                  idx === activeIndex
                    ? 'bg-[#141414] border-[#FFD600]/50'
                    : 'bg-[#0d0d0d] border-white/[0.07] hover:border-white/20'
                }`}
              >
                <p className="text-xs text-[#A1A1A1] mb-1.5">{lang.label}</p>
                <p className="text-sm font-medium text-white leading-snug">
                  “{lang.phrase}”
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
