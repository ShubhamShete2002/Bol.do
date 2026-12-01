import { motion } from 'motion/react';
import { ArrowUpRight, Smartphone } from 'lucide-react';
import { ANDROID_DOWNLOAD_URL, BRAND } from '../config/siteConfig';

export function DownloadSection() {
  return (
    <section
      id="download"
      className="py-24 sm:py-32 bg-[#111111] border-t border-white/[0.08] relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_55%_at_50%_100%,rgba(255,214,0,0.09),transparent_70%)]"
      />

      <div className="relative max-w-4xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-3xl bg-[#080808] border border-white/10 px-6 py-14 sm:px-14 sm:py-20 text-center space-y-8"
        >
          <div className="w-12 h-12 rounded-2xl bg-[#141414] border border-[#FFD600]/40 text-[#FFD600] flex items-center justify-center mx-auto">
            <Smartphone className="w-5 h-5 stroke-[1.9]" aria-hidden="true" />
          </div>

          <div className="space-y-4 max-w-2xl mx-auto">
            <h2 className="font-display font-bold text-[clamp(2.1rem,4.4vw,3.5rem)] tracking-[-0.03em] leading-[1.08] text-white text-balance">
              Ready to simplify your everyday?
            </h2>
            <p className="text-base sm:text-xl text-[#A1A1A1] leading-relaxed">
              Your next conversation starts with Bol.Do.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 pt-2">
            <a
              href={ANDROID_DOWNLOAD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-[#FFD600] text-[#080808] font-display text-[15px] font-semibold tracking-tight hover:bg-[#ffe147] active:scale-[0.98] transition-all duration-200 whitespace-nowrap shrink-0"
            >
              <span>Download Android App</span>
              <ArrowUpRight className="w-4 h-4 stroke-[2.3]" aria-hidden="true" />
            </a>

            <a
              href="#voice-demo"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-[#141414] text-white border border-white/15 font-display text-[15px] font-semibold tracking-tight hover:border-[#FFD600]/55 hover:bg-[#1a1a1a] active:scale-[0.98] transition-all duration-200 whitespace-nowrap shrink-0"
            >
              <span>Explore the experience</span>
            </a>
          </div>

          <div className="pt-4 space-y-1.5 text-xs text-[#A1A1A1]">
            <p>{BRAND.prototypeNotice}</p>
            <p>
              Opens the official Google Drive folder where you can access the Android APK.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
