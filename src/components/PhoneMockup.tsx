import { ReactNode } from 'react';
import {
  Check,
  ChevronRight,
  Globe,
  Mic,
  Package,
  ShieldCheck,
  ShoppingBag,
  Navigation,
  SlidersHorizontal,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface PhoneFrameProps {
  children: ReactNode;
  className?: string;
}

export function PhoneFrame({ children, className = '' }: PhoneFrameProps) {
  return (
    <div
      className={`relative mx-auto w-[288px] sm:w-[310px] rounded-[46px] p-[10px] bg-gradient-to-b from-[#2b2b2b] via-[#171717] to-[#232323] shadow-[0_32px_90px_-20px_rgba(0,0,0,0.92),0_0_0_1px_rgba(255,255,255,0.12)] ${className}`}
    >
      {/* Subtle side hardware keys */}
      <span
        aria-hidden="true"
        className="absolute -right-[2.5px] top-28 w-[3px] h-14 rounded-r bg-[#2f2f2f]"
      />
      <span
        aria-hidden="true"
        className="absolute -right-[2.5px] top-46 w-[3px] h-9 rounded-r bg-[#292929]"
      />

      {/* Inner screen bezel */}
      <div className="relative rounded-[37px] bg-[#080808] overflow-hidden border border-white/[0.08] aspect-[9/19.2] flex flex-col">
        {/* Subtle glass highlight along top bevel */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-white/[0.04] to-transparent z-20"
        />

        {/* Android status bar */}
        <div className="relative z-10 flex items-center justify-between px-6 pt-3.5 pb-2 text-[11px] font-mono tabular-nums text-white/75 select-none">
          <span>9:41</span>
          {/* Center punch-hole camera */}
          <span
            aria-hidden="true"
            className="w-3 h-3 rounded-full bg-[#020202] ring-1 ring-white/10"
          />
          <div className="flex items-center gap-1.5">
            <span className="inline-block w-3 h-2 border border-white/60 rounded-[2px] p-[1px]">
              <span className="block h-full w-full bg-white/80 rounded-[1px]" />
            </span>
          </div>
        </div>

        {/* App screen content */}
        <div className="relative z-10 flex-1 flex flex-col px-5 pb-5 pt-2">
          {children}
        </div>

        {/* Home gesture bar */}
        <div className="pb-2 flex justify-center">
          <span aria-hidden="true" className="w-24 h-1 rounded-full bg-white/20" />
        </div>
      </div>
    </div>
  );
}

/** Hero screen: Active voice conversation matching the Bol.Do Android app */
export function HeroAppScreen() {
  const barHeights = [14, 24, 34, 18, 30, 22, 14];

  return (
    <PhoneFrame>
      <div className="flex items-center justify-between pb-4 border-b border-white/[0.08]">
        <BrandLogo className="text-base" />
        <span className="text-[11px] text-[#A1A1A1] tracking-wide">English</span>
      </div>

      {/* Conversational exchange */}
      <div className="flex-1 flex flex-col justify-center gap-4 py-4">
        {/* User speech bubble */}
        <div className="self-end max-w-[85%] rounded-2xl rounded-br-md bg-[#161616] border border-white/10 px-4 py-3">
          <p className="text-[13px] text-white leading-snug">
            Where is my Amazon order?
          </p>
        </div>

        {/* Bol.Do assistant response */}
        <div className="self-start w-full rounded-2xl rounded-bl-md bg-[#111111] border border-white/10 p-4 space-y-3">
          <div className="flex items-center justify-between text-[11px] text-[#A1A1A1]">
            <span className="text-[#FFD600] font-medium">Bol.Do</span>
            <span className="font-mono tabular-nums">Amazon</span>
          </div>
          <p className="text-[13px] text-white/95 leading-relaxed">
            Your order is out for delivery and scheduled to arrive by 6:40 PM today.
          </p>
          <div className="pt-2 border-t border-white/[0.07] flex items-center justify-between text-[11px] text-[#A1A1A1]">
            <span>Out for delivery</span>
            <span className="text-white font-mono tabular-nums">6:40 PM</span>
          </div>
        </div>

        {/* Quiet follow-up */}
        <p className="text-[12px] text-[#A1A1A1] leading-relaxed pl-1">
          “Would you like me to check your Zepto order next?”
        </p>
      </div>

      {/* Bottom voice dock */}
      <div className="pt-3 flex flex-col items-center gap-3">
        <div className="flex items-center justify-center gap-1 h-8" aria-hidden="true">
          {barHeights.map((height, idx) => (
            <span
              key={idx}
              style={{
                height: `${height}px`,
                animationDelay: `${idx * 0.12}s`,
              }}
              className="w-[3px] rounded-full bg-[#FFD600]/80 animate-wave-bar"
            />
          ))}
        </div>

        <div className="relative flex items-center justify-center">
          <span
            aria-hidden="true"
            className="absolute w-16 h-16 rounded-full border border-[#FFD600]/25"
          />
          <div className="w-14 h-14 rounded-full bg-[#FFD600] text-[#080808] flex items-center justify-center shadow-[0_0_28px_rgba(255,214,0,0.35)]">
            <Mic className="w-6 h-6 stroke-[2.2]" aria-hidden="true" />
          </div>
        </div>

        <span className="text-[11px] text-[#A1A1A1]">Tap to speak</span>
      </div>
    </PhoneFrame>
  );
}

/** Screen 1 for Product Showcase: Voice Home Screen */
export function VoiceHomeScreen() {
  return (
    <PhoneFrame>
      <div className="flex items-center justify-between pb-3">
        <BrandLogo className="text-base" />
        <SlidersHorizontal className="w-4 h-4 text-[#A1A1A1]" aria-hidden="true" />
      </div>

      <div className="mt-6 space-y-2">
        <p className="text-[12px] text-[#A1A1A1]">Good evening</p>
        <h4 className="font-display text-[22px] font-bold leading-tight tracking-tight text-white">
          What can I check for you?
        </h4>
      </div>

      {/* Suggested prompts inside phone */}
      <div className="mt-6 space-y-2.5">
        {[
          'Where is my Amazon order?',
          'When will my Zepto order arrive?',
          'Where is my Rapido ride?',
        ].map((item) => (
          <div
            key={item}
            className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#141414] border border-white/[0.08] text-[12px] text-white/85"
          >
            <span className="truncate pr-2">{item}</span>
            <ChevronRight className="w-3.5 h-3.5 text-[#A1A1A1] shrink-0" aria-hidden="true" />
          </div>
        ))}
      </div>

      {/* Central voice button */}
      <div className="mt-auto pt-8 flex flex-col items-center gap-3">
        <div className="relative flex items-center justify-center">
          <span
            aria-hidden="true"
            className="absolute w-24 h-24 rounded-full border border-[#FFD600]/12"
          />
          <span
            aria-hidden="true"
            className="absolute w-18 h-18 rounded-full border border-[#FFD600]/25"
          />
          <div className="w-15 h-15 rounded-full bg-[#FFD600] text-[#080808] flex items-center justify-center shadow-[0_0_32px_rgba(255,214,0,0.3)]">
            <Mic className="w-6 h-6 stroke-[2.2]" aria-hidden="true" />
          </div>
        </div>
        <span className="text-[11px] text-[#A1A1A1]">Listening when you tap</span>
      </div>
    </PhoneFrame>
  );
}

/** Screen 2 for Product Showcase: Conversational Response Screen */
export function ConversationScreen() {
  return (
    <PhoneFrame>
      <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
        <BrandLogo className="text-base" />
        <span className="text-[11px] text-[#A1A1A1]">One conversation</span>
      </div>

      <div className="mt-4 space-y-3 flex-1">
        <div className="ml-auto max-w-[82%] rounded-2xl rounded-br-sm bg-[#161616] border border-white/10 px-3.5 py-2.5">
          <p className="text-[12px] text-white">When will my Zepto order arrive?</p>
        </div>

        <div className="rounded-2xl rounded-bl-sm bg-[#121212] border border-white/10 p-3.5 space-y-2.5">
          <div className="flex items-center justify-between text-[11px]">
            <span className="text-[#FFD600] font-medium">Bol.Do</span>
            <span className="text-[#A1A1A1]">Zepto</span>
          </div>
          <p className="text-[12.5px] text-white/95 leading-relaxed">
            Your demo Zepto order is expected to arrive in approximately 12 minutes.
          </p>
          <div className="pt-2 border-t border-white/[0.07] flex items-center justify-between text-[11px] font-mono tabular-nums">
            <span className="text-[#A1A1A1]">6 items packed</span>
            <span className="text-[#FFD600]">12 min</span>
          </div>
        </div>

        <div className="ml-auto max-w-[82%] rounded-2xl rounded-br-sm bg-[#161616] border border-white/10 px-3.5 py-2.5">
          <p className="text-[12px] text-white">And my Flipkart delivery?</p>
        </div>

        <div className="rounded-2xl rounded-bl-sm bg-[#121212] border border-white/10 p-3.5 space-y-1.5">
          <div className="flex items-center justify-between text-[11px]">
            <span className="text-[#FFD600] font-medium">Bol.Do</span>
            <span className="text-[#A1A1A1]">Flipkart</span>
          </div>
          <p className="text-[12.5px] text-white/95 leading-relaxed">
            It has reached the local hub and is ready for dispatch.
          </p>
        </div>
      </div>

      <div className="pt-3 flex items-center justify-between px-3 py-2 rounded-2xl bg-[#141414] border border-white/10">
        <span className="text-[11px] text-[#A1A1A1]">Ask a follow-up...</span>
        <span className="w-8 h-8 rounded-full bg-[#FFD600] text-[#080808] flex items-center justify-center">
          <Mic className="w-4 h-4 stroke-[2.2]" aria-hidden="true" />
        </span>
      </div>
    </PhoneFrame>
  );
}

/** Screen 3 for Product Showcase: Profile & Prototype Services Screen */
export function ProfileServicesScreen() {
  const rows = [
    { name: 'Amazon', sub: 'Shopping deliveries', icon: Package },
    { name: 'Flipkart', sub: 'Online orders', icon: ShoppingBag },
    { name: 'Zepto', sub: 'Grocery updates', icon: ShoppingBag },
    { name: 'Rapido', sub: 'Ride updates', icon: Navigation },
  ];

  return (
    <PhoneFrame>
      <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
        <span className="font-display text-sm font-semibold text-white">
          Services & Preferences
        </span>
        <span className="text-[11px] text-[#A1A1A1]">Prototype</span>
      </div>

      <div className="mt-4 space-y-2">
        <p className="text-[11px] text-[#A1A1A1] pb-1">Demonstrated services</p>
        {rows.map((row) => {
          const Icon = row.icon;
          return (
            <div
              key={row.name}
              className="flex items-center justify-between p-2.5 rounded-xl bg-[#141414] border border-white/[0.08]"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-lg bg-[#080808] border border-white/10 flex items-center justify-center shrink-0">
                  <Icon className="w-3.5 h-3.5 text-[#FFD600]" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-[12.5px] font-medium text-white truncate">{row.name}</p>
                  <p className="text-[10.5px] text-[#A1A1A1] truncate">{row.sub}</p>
                </div>
              </div>
              <span className="w-5 h-5 rounded-full bg-[#FFD600]/15 text-[#FFD600] flex items-center justify-center shrink-0">
                <Check className="w-3 h-3 stroke-[2.5]" aria-hidden="true" />
              </span>
            </div>
          );
        })}
      </div>

      <div className="mt-4 pt-3 border-t border-white/[0.08] space-y-2.5">
        <div className="flex items-center justify-between text-[12px]">
          <span className="flex items-center gap-2 text-white/85">
            <Globe className="w-3.5 h-3.5 text-[#FFD600]" aria-hidden="true" />
            <span>Language</span>
          </span>
          <span className="text-[#A1A1A1]">Auto-detect</span>
        </div>

        <div className="flex items-center justify-between text-[12px]">
          <span className="flex items-center gap-2 text-white/85">
            <ShieldCheck className="w-3.5 h-3.5 text-[#FFD600]" aria-hidden="true" />
            <span>Mic access</span>
          </span>
          <span className="text-[#FFD600] font-medium">Tap only</span>
        </div>
      </div>
    </PhoneFrame>
  );
}
