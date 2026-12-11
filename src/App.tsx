import { useEffect, useState } from 'react';
import { NEW_PLANTS, type PlantItem } from './data/plants';
import {
  TRANSLATIONS,
  resolveInitialLocale,
  type Locale,
} from './i18n/translations';
import { toggleFavoriteId } from './utils/gardenLogic';
import { IntroSplash, type IntroPhase } from './components/IntroSplash';
import { HeroSection } from './components/HeroSection';
import { GardenFeaturesSection } from './components/GardenFeaturesSection';
import { SnapIdentifySection } from './components/SnapIdentifySection';
import { NewPlantsSection } from './components/NewPlantsSection';
import { CommunityFooterSection } from './components/CommunityFooterSection';
import {
  ContactModal,
  GardenToolsModal,
  PlantDetailModal,
  TutorialModal,
  type ToolsTab,
} from './components/GardenModals';

const FAVORITES_STORAGE_KEY = 'gardenia:favorites:v1';
const NEWSLETTER_STORAGE_KEY = 'gardenia:newsletter:v1';
const LANG_STORAGE_KEY = 'gardenia:lang:v1';

const DEFAULT_FAVORITES = NEW_PLANTS.filter((p) => p.defaultFavorited).map(
  (p) => p.id
);

function shouldSkipIntro(): boolean {
  if (typeof window === 'undefined') return true;
  const params = new URLSearchParams(window.location.search);
  if (params.get('autostart') === '1') return true;
  if (
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    return true;
  }
  return false;
}

function loadSavedLocale(): Locale {
  if (typeof window === 'undefined') return 'en';
  let stored: string | null = null;
  try {
    stored = window.localStorage.getItem(LANG_STORAGE_KEY);
  } catch {
    stored = null;
  }
  return resolveInitialLocale(window.location.search, stored);
}

function loadSavedFavorites(): string[] {
  try {
    const raw = window.localStorage.getItem(FAVORITES_STORAGE_KEY);
    if (!raw) return DEFAULT_FAVORITES;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((item): item is string => typeof item === 'string')
      : DEFAULT_FAVORITES;
  } catch {
    return DEFAULT_FAVORITES;
  }
}

function loadSavedNewsletter(): string | null {
  try {
    return window.localStorage.getItem(NEWSLETTER_STORAGE_KEY);
  } catch {
    return null;
  }
}

export default function App() {
  const [locale, setLocale] = useState<Locale>(loadSavedLocale);
  const [introPhase, setIntroPhase] = useState<IntroPhase>(() =>
    shouldSkipIntro() ? 'done' : 'reveal'
  );
  const [favorites, setFavorites] = useState<string[]>(loadSavedFavorites);
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(
    loadSavedNewsletter
  );

  const [selectedPlant, setSelectedPlant] = useState<PlantItem | null>(null);
  const [toolsTab, setToolsTab] = useState<ToolsTab | null>(null);
  const [showTutorial, setShowTutorial] = useState(false);
  const [showContact, setShowContact] = useState(false);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === 'fa' ? 'rtl' : 'ltr';
    document.title = TRANSLATIONS[locale].metaTitle;
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, locale);
    } catch {
      // Ignore storage quota errors in restricted environments
    }
  }, [locale]);

  useEffect(() => {
    if (introPhase === 'reveal') {
      const timer = window.setTimeout(() => setIntroPhase('glide'), 850);
      return () => window.clearTimeout(timer);
    }
    if (introPhase === 'glide') {
      const timer = window.setTimeout(() => setIntroPhase('done'), 780);
      return () => window.clearTimeout(timer);
    }
  }, [introPhase]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        FAVORITES_STORAGE_KEY,
        JSON.stringify(favorites)
      );
    } catch {
      // Ignore storage quota errors in restricted environments
    }
  }, [favorites]);

  const handleToggleLocale = () => {
    setLocale((prev) => (prev === 'en' ? 'fa' : 'en'));
  };

  const handleToggleFavorite = (plantId: string) => {
    setFavorites((prev) => toggleFavoriteId(prev, plantId));
  };

  const handleSubscribe = (email: string) => {
    setSubscribedEmail(email);
    try {
      window.localStorage.setItem(NEWSLETTER_STORAGE_KEY, email);
    } catch {
      // Ignore storage quota errors
    }
  };

  const handleScrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#eeeeee] text-[#172214]">
      <IntroSplash phase={introPhase} locale={locale} />

      <main>
        <HeroSection
          locale={locale}
          onToggleLocale={handleToggleLocale}
          ready={introPhase !== 'reveal'}
          logoVisible={introPhase === 'done'}
          onOpenContact={() => setShowContact(true)}
          onOpenTutorial={() => setShowTutorial(true)}
          onOpenSnap={() => setToolsTab('snap')}
          onScrollToSection={handleScrollToSection}
        />

        <GardenFeaturesSection
          locale={locale}
          onOpenDesigner={() => setToolsTab('finder')}
          onOpenIdeas={() => setToolsTab('ideas')}
          onOpenFinder={() => setToolsTab('finder')}
        />

        <SnapIdentifySection
          locale={locale}
          onOpenSnap={() => setToolsTab('snap')}
          onOpenFinder={() => setToolsTab('finder')}
        />

        <NewPlantsSection
          locale={locale}
          plants={NEW_PLANTS}
          favorites={favorites}
          onToggleFavorite={handleToggleFavorite}
          onSelectPlant={(plant) => setSelectedPlant(plant)}
        />

        <CommunityFooterSection
          locale={locale}
          subscribedEmail={subscribedEmail}
          onSubscribe={handleSubscribe}
          onOpenContact={() => setShowContact(true)}
          onOpenFinder={() => setToolsTab('finder')}
          onScrollToSection={handleScrollToSection}
        />
      </main>

      {selectedPlant && (
        <PlantDetailModal
          locale={locale}
          plant={selectedPlant}
          isFavorited={favorites.includes(selectedPlant.id)}
          onToggleFavorite={handleToggleFavorite}
          onClose={() => setSelectedPlant(null)}
        />
      )}

      {toolsTab && (
        <GardenToolsModal
          locale={locale}
          initialTab={toolsTab}
          onSelectPlant={(plant) => setSelectedPlant(plant)}
          onClose={() => setToolsTab(null)}
        />
      )}

      {showTutorial && (
        <TutorialModal locale={locale} onClose={() => setShowTutorial(false)} />
      )}

      {showContact && (
        <ContactModal locale={locale} onClose={() => setShowContact(false)} />
      )}
    </div>
  );
}
