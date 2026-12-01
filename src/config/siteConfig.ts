export const ANDROID_DOWNLOAD_URL =
  'https://drive.google.com/drive/folders/10tKwxul7OwFGVUwRHQoAke7V3RkOol_d?usp=sharing';

export const BRAND = {
  name: 'Bol.Do',
  primaryTagline: 'Everything you need. Just ask.',
  secondaryTagline: 'All your deliveries. One conversation.',
  prototypeNotice: 'Bol.Do is currently available as a prototype experience.',
  contactEmail: 'hello@bol.do',
} as const;

export const CREATOR = {
  name: 'Shubham Shete',
  linkedinUrl: 'https://www.linkedin.com/in/sheteshubham',
} as const;

export interface NavItem {
  label: string;
  href: string;
}

export const NAV_LINKS: NavItem[] = [
  { label: 'Product', href: '#product' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Features', href: '#features' },
  { label: 'Download', href: '#download' },
];

export interface DemoPromptScenario {
  id: string;
  service: 'Amazon' | 'Flipkart' | 'Zepto' | 'Rapido';
  prompt: string;
  response: string;
  detailLabel: string;
  detailValue: string;
  followUpQuestion: string;
  followUpUserReply: string;
  followUpAssistantReply: string;
  followUpDetailLabel: string;
  followUpDetailValue: string;
  keywords: string[];
}

export const DEMO_SCENARIOS: DemoPromptScenario[] = [
  {
    id: 'amazon',
    service: 'Amazon',
    prompt: 'Where is my Amazon order?',
    response: 'Your demo Amazon order is currently out for delivery.',
    detailLabel: 'Simulated status',
    detailValue: 'Out for delivery · Courier nearby',
    followUpQuestion: 'Would you like to see the estimated delivery time?',
    followUpUserReply: 'Yes, when will it reach?',
    followUpAssistantReply:
      'Your demo Amazon package is estimated to arrive today between 6:30 PM and 7:15 PM.',
    followUpDetailLabel: 'Estimated window',
    followUpDetailValue: '6:30 PM – 7:15 PM · Demo order',
    keywords: ['amazon', 'package', 'parcel', 'shopping'],
  },
  {
    id: 'flipkart',
    service: 'Flipkart',
    prompt: 'Track my Flipkart delivery.',
    response:
      'Your demo Flipkart delivery has reached the local hub and is scheduled for dispatch.',
    detailLabel: 'Simulated status',
    detailValue: 'At local hub · Ready for dispatch',
    followUpQuestion: 'Should I read out the items in this demo shipment?',
    followUpUserReply: 'Yes, what is inside?',
    followUpAssistantReply:
      'This demo shipment contains Wireless Earbuds and a USB-C braided cable, paid via UPI.',
    followUpDetailLabel: 'Demo summary',
    followUpDetailValue: '2 items · Prepaid',
    keywords: ['flipkart', 'track', 'shipment', 'delivery'],
  },
  {
    id: 'zepto',
    service: 'Zepto',
    prompt: 'When will my Zepto order arrive?',
    response:
      'Your demo Zepto order is expected to arrive in approximately 12 minutes.',
    detailLabel: 'Simulated ETA',
    detailValue: '12 min · Packed and en route',
    followUpQuestion: 'Would you like me to check if all items were packed?',
    followUpUserReply: 'Yes, check the items.',
    followUpAssistantReply:
      'All 6 demo grocery items were packed without substitutions and handed to the delivery partner.',
    followUpDetailLabel: 'Order check',
    followUpDetailValue: '6 of 6 items packed · Demo',
    keywords: ['zepto', 'grocery', 'groceries', 'minutes', 'arrive'],
  },
  {
    id: 'rapido',
    service: 'Rapido',
    prompt: 'Where is my Rapido ride?',
    response:
      'Your demo Rapido captain is 4 minutes away and approaching your pickup point.',
    detailLabel: 'Simulated pickup',
    detailValue: '4 min away · Main Gate Road',
    followUpQuestion: 'Would you like to hear the simulated vehicle details?',
    followUpUserReply: 'Yes, share the details.',
    followUpAssistantReply:
      'Demo vehicle details: Black scooter ending in 4821, arriving near the main gate.',
    followUpDetailLabel: 'Demo ride info',
    followUpDetailValue: 'Vehicle · 4821 · 1.1 km away',
    keywords: ['rapido', 'ride', 'captain', 'cab', 'bike', 'auto'],
  },
];

export interface ProblemItem {
  id: string;
  index: string;
  title: string;
  description: string;
  caption: string;
}

export const PROBLEM_CARDS: ProblemItem[] = [
  {
    id: 'multiple-apps',
    index: '01',
    title: 'Multiple apps',
    description: 'Your orders live everywhere.',
    caption: 'Shopping, groceries, and rides scattered across separate tabs and notifications.',
  },
  {
    id: 'endless-searching',
    index: '02',
    title: 'Endless searching',
    description: 'Opening apps just to check one update.',
    caption: 'Tapping through menus, loading screens, and order histories for a two-second answer.',
  },
  {
    id: 'repetitive-effort',
    index: '03',
    title: 'Repetitive effort',
    description: 'Repeating the same questions again and again.',
    caption: 'Checking status updates manually across services throughout the day.',
  },
];

export interface HowItWorksStep {
  number: string;
  title: string;
  description: string;
}

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    number: '01',
    title: 'Just ask',
    description: 'Speak naturally. No complicated commands.',
  },
  {
    number: '02',
    title: 'Bol.Do understands',
    description: 'Your assistant understands what you need.',
  },
  {
    number: '03',
    title: 'Get your answer',
    description: 'Receive clear updates in one conversation.',
  },
];

export interface ServiceItem {
  id: 'amazon' | 'flipkart' | 'zepto' | 'rapido';
  name: string;
  description: string;
  category: string;
  samplePrompt: string;
}

export const SUPPORTED_SERVICES: ServiceItem[] = [
  {
    id: 'amazon',
    name: 'Amazon',
    description: 'Track your shopping deliveries.',
    category: 'Shopping deliveries',
    samplePrompt: 'Where is my Amazon order?',
  },
  {
    id: 'flipkart',
    name: 'Flipkart',
    description: 'Stay updated on your orders.',
    category: 'Online orders',
    samplePrompt: 'Track my Flipkart delivery.',
  },
  {
    id: 'zepto',
    name: 'Zepto',
    description: 'Check your grocery delivery status.',
    category: 'Quick groceries',
    samplePrompt: 'When will my Zepto order arrive?',
  },
  {
    id: 'rapido',
    name: 'Rapido',
    description: 'Manage ride-related updates.',
    category: 'Everyday rides',
    samplePrompt: 'Where is my Rapido ride?',
  },
];

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  spanClass: string;
}

export const FEATURES: FeatureItem[] = [
  {
    id: 'voice-first',
    title: 'Voice First',
    description: 'Your voice is the interface. No complicated navigation.',
    spanClass: 'md:col-span-7',
  },
  {
    id: 'multilingual',
    title: 'Multilingual',
    description: "Communicate naturally in the language you're comfortable with.",
    spanClass: 'md:col-span-5',
  },
  {
    id: 'one-conversation',
    title: 'One Conversation',
    description: 'Keep your everyday service interactions in one place.',
    spanClass: 'md:col-span-5',
  },
  {
    id: 'contextual-intelligence',
    title: 'Contextual Intelligence',
    description: 'Ask follow-up questions without starting from scratch.',
    spanClass: 'md:col-span-7',
  },
  {
    id: 'simple-experience',
    title: 'Simple Experience',
    description: 'No clutter. No unnecessary screens. Just what you need.',
    spanClass: 'md:col-span-6',
  },
  {
    id: 'privacy-conscious',
    title: 'Privacy Conscious',
    description: 'Microphone access should always be intentional and user-controlled.',
    spanClass: 'md:col-span-6',
  },
];

export interface LanguageExample {
  id: string;
  label: string;
  nativeLabel: string;
  phrase: string;
  reply: string;
  romanized?: string;
}

export const MULTILINGUAL_EXAMPLES: LanguageExample[] = [
  {
    id: 'en',
    label: 'English',
    nativeLabel: 'English',
    phrase: 'Where is my order?',
    reply: 'Your demo order is out for delivery and arrives in 12 minutes.',
  },
  {
    id: 'hi',
    label: 'Hindi',
    nativeLabel: 'हिन्दी',
    phrase: 'मेरा ऑर्डर कहाँ है?',
    romanized: 'Mera order kahan hai?',
    reply: 'आपका डेमो ऑर्डर डिलीवरी के लिए निकल चुका है और लगभग 12 मिनट में पहुँचेगा।',
  },
  {
    id: 'ml',
    label: 'Malayalam',
    nativeLabel: 'മലയാളം',
    phrase: 'എന്റെ ഓർഡർ എവിടെയാണ്?',
    romanized: 'Ente order evideyaanu?',
    reply: 'നിങ്ങളുടെ ഡെമോ ഓർഡർ ഡെലിവറിക്കായി പുറപ്പെട്ടു, ഏകദേശം 12 മിനിറ്റിനുള്ളിൽ എത്തും.',
  },
  {
    id: 'mr',
    label: 'Marathi',
    nativeLabel: 'मराठी',
    phrase: 'माझी ऑर्डर कुठे आहे?',
    romanized: 'Majhi order kuthe aahe?',
    reply: 'तुमची डेमो ऑर्डर डिलिव्हरीसाठी निघाली आहे आणि सुमारे 12 मिनिटांत पोहोचेल.',
  },
];

export function matchSpokenQuery(transcript: string): {
  matchedScenario: DemoPromptScenario | null;
  fallbackResponse: string;
  fallbackFollowUp: string;
} {
  const lower = transcript.toLowerCase();

  for (const scenario of DEMO_SCENARIOS) {
    if (scenario.keywords.some((kw) => lower.includes(kw))) {
      return {
        matchedScenario: scenario,
        fallbackResponse: scenario.response,
        fallbackFollowUp: scenario.followUpQuestion,
      };
    }
  }

  // Handle multilingual order queries gracefully
  if (
    lower.includes('order') ||
    lower.includes('ऑर्डर') ||
    lower.includes('ഓർഡർ') ||
    lower.includes('delivery') ||
    lower.includes('where')
  ) {
    return {
      matchedScenario: DEMO_SCENARIOS[0],
      fallbackResponse: DEMO_SCENARIOS[0].response,
      fallbackFollowUp: DEMO_SCENARIOS[0].followUpQuestion,
    };
  }

  return {
    matchedScenario: null,
    fallbackResponse:
      'In this interactive prototype, Bol.Do demonstrates simulated updates for Amazon, Flipkart, Zepto, and Rapido.',
    fallbackFollowUp: 'Try asking: "Where is my Amazon order?" or tap an example below.',
  };
}
