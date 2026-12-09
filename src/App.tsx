import { useEffect, useState } from 'react';
import type {
  ClientNicheId,
  CommercialSample,
  PackageId,
} from './data/agencyData';
import type { SubmittedBrief } from './utils/agencyLogic';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ShowcaseSection } from './components/ShowcaseSection';
import { PricingSection } from './components/PricingSection';
import { TargetClientsSection } from './components/TargetClientsSection';
import { ProcessAndFaqSection } from './components/ProcessAndFaqSection';
import { BookingSection } from './components/BookingSection';
import { Footer } from './components/Footer';
import { StoryboardModal } from './components/StoryboardModal';

const STORAGE_KEY = 'indigolens_ads_briefs_v1';

function loadSavedBriefs(): SubmittedBrief[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [selectedPackageId, setSelectedPackageId] = useState<PackageId>('full-funnel');
  const [selectedNiche, setSelectedNiche] = useState<ClientNicheId>('d2c');
  const [activeSample, setActiveSample] = useState<CommercialSample | null>(null);
  const [savedBriefs, setSavedBriefs] = useState<SubmittedBrief[]>(() => loadSavedBriefs());

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(savedBriefs));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [savedBriefs]);

  const scrollToSection = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectPackage = (packageId: PackageId) => {
    setSelectedPackageId(packageId);
    if (packageId === 'white-label') {
      setSelectedNiche('agency');
    }
    scrollToSection('book');
  };

  const handleSelectClientAndPackage = (
    nicheId: ClientNicheId,
    packageId: PackageId
  ) => {
    setSelectedNiche(nicheId);
    setSelectedPackageId(packageId);
    scrollToSection('book');
  };

  const handleSaveBrief = (brief: SubmittedBrief) => {
    setSavedBriefs((prev) => [brief, ...prev].slice(0, 10));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAF9] text-[#1A1A1A]">
      <Navbar onStartBrief={() => scrollToSection('book')} />

      <main className="flex-1">
        <HeroSection
          onExplorePackages={() => scrollToSection('packages')}
          onStartBrief={() => scrollToSection('book')}
        />

        <ShowcaseSection
          onPreviewCommercial={(sample) => setActiveSample(sample)}
          onOrderSimilar={(packageId, nicheId) =>
            handleSelectClientAndPackage(nicheId, packageId)
          }
        />

        <PricingSection
          selectedPackageId={selectedPackageId}
          onSelectPackage={handleSelectPackage}
        />

        <TargetClientsSection onSelectClientNiche={handleSelectClientAndPackage} />

        <ProcessAndFaqSection />

        <BookingSection
          selectedPackageId={selectedPackageId}
          selectedNiche={selectedNiche}
          onChangePackage={setSelectedPackageId}
          onChangeNiche={setSelectedNiche}
          savedBriefs={savedBriefs}
          onSaveBrief={handleSaveBrief}
        />
      </main>

      <Footer />

      <StoryboardModal
        sample={activeSample}
        onClose={() => setActiveSample(null)}
        onOrderSimilar={(packageId, nicheId) =>
          handleSelectClientAndPackage(nicheId, packageId)
        }
      />
    </div>
  );
}
