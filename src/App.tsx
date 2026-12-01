import { useCallback, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { ServiceItem } from './config/siteConfig';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { VoiceDemoSection } from './components/VoiceDemoSection';
import { ProblemSection } from './components/ProblemSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { ServicesSection } from './components/ServicesSection';
import { FeaturesSection } from './components/FeaturesSection';
import { MultilingualSection } from './components/MultilingualSection';
import { ProductShowcaseSection } from './components/ProductShowcaseSection';
import { DownloadSection } from './components/DownloadSection';
import { Footer, FooterModalType } from './components/Footer';
import { InfoModal } from './components/InfoModal';

export default function App() {
  const [demoTrigger, setDemoTrigger] = useState<{
    scenarioId: string;
    nonce: number;
  } | null>(null);
  const [activeModal, setActiveModal] = useState<FooterModalType>(null);

  const handleTryService = useCallback((serviceId: ServiceItem['id']) => {
    const demoEl = document.getElementById('voice-demo');
    if (demoEl) {
      demoEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setDemoTrigger({ scenarioId: serviceId, nonce: Date.now() });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#080808] text-white selection:bg-[#FFD600] selection:text-[#080808]">
        <Navbar />
        <main>
          <HeroSection />
          <VoiceDemoSection externalTrigger={demoTrigger} />
          <ProblemSection />
          <HowItWorksSection />
          <ServicesSection onTryService={handleTryService} />
          <FeaturesSection />
          <MultilingualSection />
          <ProductShowcaseSection />
          <DownloadSection />
        </main>
        <Footer onOpenModal={setActiveModal} />
        <InfoModal activeModal={activeModal} onClose={() => setActiveModal(null)} />
      </div>
    </MotionConfig>
  );
}
