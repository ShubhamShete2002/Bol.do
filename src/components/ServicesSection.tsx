import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { ServiceItem, SUPPORTED_SERVICES } from '../config/siteConfig';

interface ServicesSectionProps {
  onTryService: (serviceId: ServiceItem['id']) => void;
}

function ServiceMark({ id }: { id: ServiceItem['id'] }) {
  switch (id) {
    case 'amazon':
      return (
        <svg viewBox="0 0 40 40" className="w-9 h-9" aria-hidden="true" fill="none">
          <rect
            x="1"
            y="1"
            width="38"
            height="38"
            rx="10"
            className="fill-[#080808] stroke-white/15"
          />
          <text
            x="20"
            y="22"
            textAnchor="middle"
            className="fill-white font-display font-bold text-[16px]"
          >
            a
          </text>
          <path
            d="M11 26.5C15.8 30.2 24.2 30.2 29 26.5"
            stroke="#FFD600"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M27.2 25.5L29.6 26.2L28.5 28.6"
            stroke="#FFD600"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'flipkart':
      return (
        <svg viewBox="0 0 40 40" className="w-9 h-9" aria-hidden="true" fill="none">
          <rect
            x="1"
            y="1"
            width="38"
            height="38"
            rx="10"
            className="fill-[#080808] stroke-white/15"
          />
          <path
            d="M13 14.5H27L25.5 28.5H14.5L13 14.5Z"
            stroke="white"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M16.5 14.5V12.5C16.5 10.6 18 9.2 20 9.2C22 9.2 23.5 10.6 23.5 12.5V14.5"
            stroke="#FFD600"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M18 19.5H22.5M18 23H21.2"
            stroke="#FFD600"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'zepto':
      return (
        <svg viewBox="0 0 40 40" className="w-9 h-9" aria-hidden="true" fill="none">
          <rect
            x="1"
            y="1"
            width="38"
            height="38"
            rx="10"
            className="fill-[#080808] stroke-white/15"
          />
          <path
            d="M13 13.5H27L13.5 26.5H27"
            stroke="white"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="27" cy="13.5" r="2.2" fill="#FFD600" />
        </svg>
      );
    case 'rapido':
      return (
        <svg viewBox="0 0 40 40" className="w-9 h-9" aria-hidden="true" fill="none">
          <rect
            x="1"
            y="1"
            width="38"
            height="38"
            rx="10"
            className="fill-[#080808] stroke-white/15"
          />
          <path
            d="M13 27V13H21C24 13 26 14.8 26 17.5C26 20.1 24 21.8 21 21.8H13"
            stroke="white"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M20.5 21.8L26.5 27"
            stroke="#FFD600"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}

const MARQUEE_ITEMS = [
  'Amazon Shopping Deliveries',
  'Flipkart Order Tracking',
  'Zepto Grocery Updates',
  'Rapido Ride Status',
  'Everything you need. Just ask.',
  'All your deliveries. One conversation.',
];

export function ServicesSection({ onTryService }: ServicesSectionProps) {
  return (
    <section className="py-24 sm:py-32 bg-[#111111] border-t border-white/[0.08] overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
        >
          <div className="space-y-4 max-w-2xl">
            <h2 className="font-display font-bold text-[clamp(2.1rem,4vw,3.4rem)] tracking-[-0.03em] leading-[1.08] text-white text-balance">
              Your everyday services.
              <br />
              <span className="text-[#FFD600]">One place.</span>
            </h2>
            <p className="text-base sm:text-lg text-[#A1A1A1] leading-relaxed">
              Services demonstrated in the Bol.Do prototype using simulated responses.
            </p>
          </div>
          <p className="text-xs text-[#A1A1A1] max-w-xs leading-relaxed">
            Select any service below to test its simulated voice prompt in the live demo above.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SUPPORTED_SERVICES.map((service, idx) => (
            <motion.button
              key={service.id}
              type="button"
              onClick={() => onTryService(service.id)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group text-left rounded-2xl bg-[#141414] border border-white/10 p-6 flex flex-col justify-between min-h-[224px] transition-all duration-200 hover:-translate-y-1 hover:border-[#FFD600]/45 cursor-pointer"
            >
              <div className="flex items-start justify-between">
                <ServiceMark id={service.id} />
                <ArrowUpRight
                  className="w-4 h-4 text-[#A1A1A1] group-hover:text-[#FFD600] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200"
                  aria-hidden="true"
                />
              </div>

              <div className="space-y-2 mt-8">
                <p className="text-xs text-[#A1A1A1]">{service.category}</p>
                <h3 className="font-display text-xl font-semibold text-white tracking-tight">
                  {service.name}
                </h3>
                <p className="text-sm text-[#A1A1A1] leading-relaxed">
                  {service.description}
                </p>
              </div>
            </motion.button>
          ))}
        </div>

        <p className="mt-6 text-xs text-[#A1A1A1]">
          Prototype note: Demonstrated integrations use simulated updates and do not connect to live user accounts.
        </p>
      </div>

      {/* Seamless slow horizontal marquee strip */}
      <div
        aria-hidden="true"
        className="mt-16 pt-8 border-t border-white/[0.07] marquee-wrapper overflow-hidden select-none"
      >
        <div className="animate-marquee flex items-center gap-10">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((text, index) => (
            <div key={index} className="flex items-center gap-10 shrink-0">
              <span className="font-display text-sm sm:text-base font-medium tracking-tight text-[#A1A1A1]/70">
                {text}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#FFD600]/55 shrink-0" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
