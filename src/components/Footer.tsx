import { ArrowUpRight, Linkedin } from 'lucide-react';
import { ANDROID_DOWNLOAD_URL, BRAND, CREATOR } from '../config/siteConfig';
import { BrandLogo } from './BrandLogo';

export type FooterModalType = 'privacy' | 'contact' | null;

interface FooterProps {
  onOpenModal: (modal: Exclude<FooterModalType, null>) => void;
}

export function Footer({ onOpenModal }: FooterProps) {
  return (
    <footer className="bg-[#080808] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-16">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-10 pb-10 border-b border-white/[0.08]">
          {/* Brand lockup with subtle animated electric-yellow dot */}
          <div className="space-y-2.5">
            <a href="#top" aria-label="Back to top" className="inline-flex items-center">
              <BrandLogo className="text-2xl" animateDot />
            </a>
            <p className="text-sm text-[#A1A1A1]">{BRAND.primaryTagline}</p>
          </div>

          {/* Navigation Links */}
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-8 gap-y-3 text-sm font-medium text-[#A1A1A1]"
          >
            <a
              href="#product"
              className="hover:text-white transition-colors whitespace-nowrap"
            >
              Product
            </a>
            <a
              href="#features"
              className="hover:text-white transition-colors whitespace-nowrap"
            >
              Features
            </a>
            <a
              href={ANDROID_DOWNLOAD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-white hover:text-[#FFD600] transition-colors whitespace-nowrap"
            >
              <span>Download</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => onOpenModal('privacy')}
              className="hover:text-white transition-colors whitespace-nowrap cursor-pointer"
            >
              Privacy
            </button>
            <button
              type="button"
              onClick={() => onOpenModal('contact')}
              className="hover:text-white transition-colors whitespace-nowrap cursor-pointer"
            >
              Contact
            </button>
          </nav>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-xs text-[#A1A1A1]">
          <div className="flex flex-col items-start gap-2">
            <p className="tracking-[0.01em]">
              <span>Built by </span>
              <span className="text-white font-medium">{CREATOR.name}</span>
            </p>
            <a
              href={CREATOR.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Shubham Shete on LinkedIn"
              className="inline-flex items-center justify-center text-[#A1A1A1] hover:text-[#0A66C2] transition-colors duration-200 rounded-sm"
            >
              <Linkedin className="w-4 h-4 stroke-[1.9]" aria-hidden="true" />
            </a>
          </div>
          <p>© {new Date().getFullYear()} Bol.Do. Prototype experience.</p>
        </div>
      </div>
    </footer>
  );
}
