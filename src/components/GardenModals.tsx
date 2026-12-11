import React, { useEffect, useState } from 'react';
import {
  Camera,
  Check,
  Droplets,
  Heart,
  Search,
  Sun,
  Thermometer,
  X,
} from 'lucide-react';
import {
  GARDEN_IDEAS,
  NEW_PLANTS,
  type LeafPattern,
  type LightLevel,
  type PlantItem,
} from '../data/plants';
import {
  TRANSLATIONS,
  formatLocaleText,
  type Locale,
} from '../i18n/translations';
import {
  filterPlants,
  getMoistureStatus,
  identifyPlantByTraits,
  validateContactForm,
  type ContactFormInput,
} from '../utils/gardenLogic';

export type ToolsTab = 'finder' | 'snap' | 'ideas';

interface ModalShellProps {
  title: string;
  subtitle?: string;
  closeLabel: string;
  onClose: () => void;
  children: React.ReactNode;
  maxWidthClass?: string;
}

function ModalShell({
  title,
  subtitle,
  closeLabel,
  onClose,
  children,
  maxWidthClass = 'max-w-[680px]',
}: ModalShellProps) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#172214]/70 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={`relative w-full ${maxWidthClass} max-h-[88vh] overflow-y-auto bg-[#f6f6f4] text-[#172214] shadow-2xl border border-[#172214]/10`}
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 px-6 sm:px-8 py-5 bg-white border-b border-[#172214]/8">
          <div>
            <h2 className="font-display font-black text-[26px] sm:text-[32px] leading-tight text-[#172214]">
              {title}
            </h2>
            {subtitle && (
              <p className="mt-1 text-[13px] text-[#6d6d6d]">{subtitle}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={closeLabel}
            className="w-10 h-10 rounded-full border border-[#172214]/15 flex items-center justify-center text-[#172214] hover:bg-[#eeeeee] transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8">{children}</div>
      </div>
    </div>
  );
}

/* 1. PLANT DETAIL CARE MODAL */
interface PlantDetailModalProps {
  locale: Locale;
  plant: PlantItem;
  isFavorited: boolean;
  onToggleFavorite: (plantId: string) => void;
  onClose: () => void;
}

export function PlantDetailModal({
  locale,
  plant,
  isFavorited,
  onToggleFavorite,
  onClose,
}: PlantDetailModalProps) {
  const [moistureReading, setMoistureReading] = useState(
    plant.idealMoisturePercent
  );
  const status = getMoistureStatus(moistureReading, 25, 60);
  const t = TRANSLATIONS[locale];
  const localizedPlant = t.plants[plant.id];
  const displayName = localizedPlant?.name ?? plant.name;
  const displayDescription = localizedPlant?.description ?? plant.description;
  const displayRange =
    localizedPlant?.soilMoistureRange ?? plant.soilMoistureRange;
  const displayWatering =
    localizedPlant?.wateringSchedule ?? plant.wateringSchedule;
  const displayTemperature = localizedPlant?.temperature ?? plant.temperature;
  const percentSign = locale === 'fa' ? '٪' : '%';

  return (
    <ModalShell
      title={displayName}
      subtitle={plant.scientificName}
      closeLabel={`${t.modals.closePrefix} ${displayName}`}
      onClose={onClose}
      maxWidthClass="max-w-[740px]"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-7 items-start">
        <div className="md:col-span-5">
          <div className="aspect-[292/360] w-full overflow-hidden bg-[#172214]">
            <img
              src={plant.image}
              alt={displayName}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="md:col-span-7 flex flex-col gap-5">
          <p className="text-[15px] leading-[1.7] text-[#454545]">
            {displayDescription}
          </p>

          <dl className="grid grid-cols-2 gap-4 py-4 border-y border-[#172214]/10 text-[13px]">
            <div>
              <dt className="text-[#787878] flex items-center gap-1.5">
                <Sun className="w-3.5 h-3.5" aria-hidden="true" />
                {t.modals.lightLabel}
              </dt>
              <dd className="mt-1 font-semibold text-[#172214]">
                {t.modals.lightLevels[plant.light]}
              </dd>
            </div>
            <div>
              <dt className="text-[#787878] flex items-center gap-1.5">
                <Droplets className="w-3.5 h-3.5" aria-hidden="true" />
                {t.modals.wateringLabel}
              </dt>
              <dd className="mt-1 font-semibold text-[#172214]">
                {displayWatering}
              </dd>
            </div>
            <div>
              <dt className="text-[#787878] flex items-center gap-1.5">
                <Thermometer className="w-3.5 h-3.5" aria-hidden="true" />
                {t.modals.temperatureLabel}
              </dt>
              <dd className="mt-1 font-semibold text-[#172214] tabular-nums">
                {displayTemperature}
              </dd>
            </div>
            <div>
              <dt className="text-[#787878]">{t.modals.workspaceFitLabel}</dt>
              <dd className="mt-1 font-semibold text-[#172214]">
                {plant.petFriendly
                  ? t.modals.petFriendlyYes
                  : t.modals.petFriendlyNo}
              </dd>
            </div>
          </dl>

          {/* Interactive Soil Moisture Simulator */}
          <div className="bg-white p-4 border border-[#172214]/10">
            <div className="flex items-center justify-between gap-3">
              <label
                htmlFor="moisture-slider"
                className="text-[13px] font-semibold text-[#172214]"
              >
                {t.modals.moistureCheckTitle} ({displayRange})
              </label>
              <span className="text-[13px] font-bold tabular-nums text-[#172214] whitespace-nowrap">
                {formatLocaleText(`${moistureReading}${percentSign}`, locale)} ·{' '}
                {t.modals.moistureStatus[status]}
              </span>
            </div>
            <input
              id="moisture-slider"
              type="range"
              min={5}
              max={85}
              value={moistureReading}
              onChange={(e) => setMoistureReading(Number(e.target.value))}
              className="mt-3 w-full accent-[#172214] cursor-pointer"
            />
            <p className="mt-2 text-[12px] leading-[1.6] text-[#6d6d6d]">
              {t.modals.moistureAdvice[status]}
            </p>
          </div>

          <div className="flex items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => onToggleFavorite(plant.id)}
              className={`inline-flex items-center gap-2 px-6 py-3 rounded-full text-[14px] font-semibold transition-colors cursor-pointer ${
                isFavorited
                  ? 'bg-[#172214] text-white hover:bg-[#263621]'
                  : 'bg-[#969a7c] text-white hover:bg-[#828668]'
              }`}
            >
              <Heart
                className={`w-4 h-4 ${isFavorited ? 'fill-white' : ''}`}
                aria-hidden="true"
              />
              <span>
                {isFavorited
                  ? t.modals.savedCollection
                  : t.modals.saveCollection}
              </span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-3 rounded-full border border-[#172214]/20 text-[14px] font-medium text-[#172214] hover:bg-white transition-colors cursor-pointer"
            >
              {t.modals.done}
            </button>
          </div>
        </div>
      </div>
    </ModalShell>
  );
}

/* 2. GARDEN DESIGNER / PLANT FINDER / SNAP IDENTIFIER MODAL */
interface GardenToolsModalProps {
  locale: Locale;
  initialTab: ToolsTab;
  onSelectPlant: (plant: PlantItem) => void;
  onClose: () => void;
}

const LIGHT_OPTIONS: Array<LightLevel | 'All'> = [
  'All',
  'Low',
  'Medium',
  'Bright Indirect',
];

const LEAF_PATTERNS: LeafPattern[] = [
  'Variegated',
  'Glossy Dewy',
  'Striped Emerald',
  'Ribbed Velvet',
];

export function GardenToolsModal({
  locale,
  initialTab,
  onSelectPlant,
  onClose,
}: GardenToolsModalProps) {
  const [activeTab, setActiveTab] = useState<ToolsTab>(initialTab);
  const [lightFilter, setLightFilter] = useState<LightLevel | 'All'>('All');
  const [petFriendlyOnly, setPetFriendlyOnly] = useState(false);
  const [query, setQuery] = useState('');

  // Snap Identifier state
  const [selectedPattern, setSelectedPattern] =
    useState<LeafPattern>('Striped Emerald');
  const [selectedLight, setSelectedLight] = useState<LightLevel>('Low');
  const [uploadedPreview, setUploadedPreview] = useState<string | null>(null);

  const t = TRANSLATIONS[locale];

  // Build localized searchable list while preserving canonical PlantItem lookup
  const searchablePlants = NEW_PLANTS.map((plant) => {
    const loc = t.plants[plant.id];
    if (!loc || locale === 'en') return plant;
    return {
      ...plant,
      name: `${loc.name} ${plant.name}`,
      subtitle: `${loc.subtitle} ${plant.subtitle}`,
      description: `${loc.description} ${plant.description}`,
      workspaceFit: `${loc.workspaceFit} ${plant.workspaceFit}`,
    };
  });

  const filteredIds = new Set(
    filterPlants(searchablePlants, {
      light: lightFilter,
      petFriendlyOnly,
      query,
    }).map((p) => p.id)
  );
  const filteredPlants = NEW_PLANTS.filter((p) => filteredIds.has(p.id));

  const snappedPlant = identifyPlantByTraits(NEW_PLANTS, {
    leafPattern: selectedPattern,
    light: selectedLight,
  });
  const snappedLoc = t.plants[snappedPlant.id];

  const handlePhotoPick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setUploadedPreview(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <ModalShell
      title={t.modals.studioTitle}
      subtitle={t.modals.studioSubtitle}
      closeLabel={`${t.modals.closePrefix} ${t.modals.studioTitle}`}
      onClose={onClose}
      maxWidthClass="max-w-[780px]"
    >
      {/* Clean Segmented Tabs */}
      <div
        role="tablist"
        aria-label={t.modals.studioTabsAria}
        className="inline-flex items-center gap-1 p-1 bg-[#e5e5e1] rounded-full mb-6"
      >
        {(
          [
            { id: 'finder', label: t.modals.tabFinder },
            { id: 'snap', label: t.modals.tabSnap },
            { id: 'ideas', label: t.modals.tabIdeas },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-5 py-2 rounded-full text-[13px] font-semibold whitespace-nowrap transition-colors cursor-pointer ${
              activeTab === tab.id
                ? 'bg-[#172214] text-white'
                : 'text-[#454545] hover:text-[#172214]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB 1: PLANT FINDER */}
      {activeTab === 'finder' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search
                className="w-4 h-4 text-[#787878] absolute start-4 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.modals.searchPlaceholder}
                aria-label={t.modals.searchAria}
                className="w-full ps-10 pe-4 py-2.5 bg-white border border-[#172214]/15 rounded-full text-[14px] text-[#172214] focus:outline-none focus:border-[#172214]"
              />
            </div>

            <label className="inline-flex items-center gap-2.5 px-4 py-2.5 bg-white border border-[#172214]/15 rounded-full text-[13px] font-medium text-[#172214] cursor-pointer shrink-0">
              <input
                type="checkbox"
                checked={petFriendlyOnly}
                onChange={(e) => setPetFriendlyOnly(e.target.checked)}
                className="accent-[#172214]"
              />
              {t.modals.petFriendlyOnly}
            </label>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[12px] font-medium text-[#6d6d6d] me-1">
              {t.modals.lightFilterLabel}
            </span>
            {LIGHT_OPTIONS.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setLightFilter(option)}
                className={`px-4 py-1.5 rounded-full text-[12px] font-semibold transition-colors cursor-pointer ${
                  lightFilter === option
                    ? 'bg-[#969a7c] text-white'
                    : 'bg-white text-[#454545] border border-[#172214]/12 hover:border-[#172214]/40'
                }`}
              >
                {option === 'All'
                  ? t.modals.allLight
                  : t.modals.lightLevels[option]}
              </button>
            ))}
          </div>

          {filteredPlants.length === 0 ? (
            <div className="bg-white p-8 text-center border border-[#172214]/10">
              <p className="text-[15px] font-medium text-[#172214]">
                {t.modals.noPlantsMatch}
              </p>
              <button
                type="button"
                onClick={() => {
                  setLightFilter('All');
                  setPetFriendlyOnly(false);
                  setQuery('');
                }}
                className="mt-3 text-[13px] font-semibold text-[#969a7c] underline cursor-pointer"
              >
                {t.modals.resetFilters}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {filteredPlants.map((plant) => {
                const loc = t.plants[plant.id];
                const name = loc?.name ?? plant.name;
                const range = loc?.soilMoistureRange ?? plant.soilMoistureRange;
                const fit = loc?.workspaceFit ?? plant.workspaceFit;
                return (
                  <button
                    key={plant.id}
                    type="button"
                    onClick={() => {
                      onClose();
                      onSelectPlant(plant);
                    }}
                    className="flex items-center gap-4 p-3 bg-white border border-[#172214]/8 hover:border-[#969a7c] text-start transition-colors cursor-pointer"
                  >
                    <img
                      src={plant.image}
                      alt={name}
                      referrerPolicy="no-referrer"
                      className="w-20 h-24 object-cover shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-[16px] font-bold text-[#172214] truncate">
                        {name}
                      </p>
                      <p className="text-[12px] text-[#787878] mt-0.5">
                        {t.modals.lightLevels[plant.light]} · {range}
                      </p>
                      <p className="text-[12px] text-[#555555] mt-1.5 line-clamp-2">
                        {fit}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: SNAP IDENTIFIER */}
      {activeTab === 'snap' && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          <div className="md:col-span-6 space-y-5">
            <div>
              <p className="text-[13px] font-semibold text-[#172214] mb-2">
                {t.modals.snapStep1}
              </p>
              <label className="flex items-center justify-center gap-2.5 w-full py-4 px-4 bg-white border border-dashed border-[#172214]/30 hover:border-[#e0884a] text-[13px] font-medium text-[#172214] cursor-pointer transition-colors">
                <Camera className="w-4 h-4 text-[#e0884a]" aria-hidden="true" />
                <span>
                  {uploadedPreview
                    ? t.modals.replaceLeafPhoto
                    : t.modals.chooseLeafPhoto}
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoPick}
                  className="sr-only"
                />
              </label>
              {uploadedPreview && (
                <img
                  src={uploadedPreview}
                  alt={locale === 'fa' ? 'پیش‌نمایش برگ بارگذاری‌شده' : 'Uploaded leaf preview'}
                  className="mt-3 w-full h-32 object-cover border border-[#172214]/10"
                />
              )}
            </div>

            <div>
              <p className="text-[13px] font-semibold text-[#172214] mb-2">
                {t.modals.snapStep2}
              </p>
              <div className="grid grid-cols-2 gap-2">
                {LEAF_PATTERNS.map((pattern) => (
                  <button
                    key={pattern}
                    type="button"
                    onClick={() => setSelectedPattern(pattern)}
                    className={`px-3 py-2 text-[12px] font-semibold border transition-colors cursor-pointer ${
                      selectedPattern === pattern
                        ? 'bg-[#e0884a] text-white border-[#e0884a]'
                        : 'bg-white text-[#172214] border-[#172214]/15 hover:border-[#e0884a]'
                    }`}
                  >
                    {t.modals.leafPatterns[pattern]}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-[13px] font-semibold text-[#172214] mb-2">
                {t.modals.snapStep3}
              </p>
              <div className="flex flex-wrap gap-2">
                {(['Low', 'Medium', 'Bright Indirect'] as const).map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setSelectedLight(lvl)}
                    className={`px-3.5 py-1.5 rounded-full text-[12px] font-semibold transition-colors cursor-pointer ${
                      selectedLight === lvl
                        ? 'bg-[#172214] text-white'
                        : 'bg-white text-[#454545] border border-[#172214]/15'
                    }`}
                  >
                    {t.modals.lightLevels[lvl]}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Matched Botanical Result Card */}
          <div className="md:col-span-6 bg-white p-5 border border-[#172214]/10">
            <p className="text-[12px] font-semibold text-[#e0884a]">
              {t.modals.snapMatchLabel}
            </p>
            <div className="mt-3 aspect-[4/3] w-full overflow-hidden bg-[#172214]">
              <img
                src={snappedPlant.image}
                alt={snappedLoc?.name ?? snappedPlant.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="mt-4 text-[21px] font-bold text-[#172214]">
              {snappedLoc?.name ?? snappedPlant.name}
            </h3>
            <p className="text-[13px] text-[#787878]">
              {snappedPlant.scientificName} ·{' '}
              {snappedLoc?.soilMoistureRange ?? snappedPlant.soilMoistureRange}
            </p>
            <p className="mt-3 text-[14px] leading-[1.65] text-[#4d4d4d]">
              {snappedLoc?.description ?? snappedPlant.description}
            </p>
            <button
              type="button"
              onClick={() => {
                onClose();
                onSelectPlant(snappedPlant);
              }}
              className="mt-4 w-full py-3 rounded-full bg-[#172214] text-white text-[13px] font-semibold hover:bg-[#273822] transition-colors cursor-pointer"
            >
              {t.modals.openFullCareGuide}
            </button>
          </div>
        </div>
      )}

      {/* TAB 3: GARDEN DESIGN IDEAS */}
      {activeTab === 'ideas' && (
        <div className="space-y-4">
          {GARDEN_IDEAS.map((idea, idx) => {
            const loc = t.ideas[idea.id];
            const indexLabel = formatLocaleText(`0${idx + 1}.`, locale);
            return (
              <div
                key={idea.id}
                className="bg-white p-5 border border-[#172214]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div>
                  <p className="text-[12px] text-[#787878]">
                    {indexLabel} {loc?.space ?? idea.space} ·{' '}
                    {t.modals.lightLevels[idea.light]}
                  </p>
                  <h3 className="mt-1 text-[19px] font-bold text-[#172214]">
                    {loc?.title ?? idea.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.65] text-[#555555] max-w-[540px]">
                    {loc?.summary ?? idea.summary}
                  </p>
                  <p className="mt-2.5 text-[12px] font-medium text-[#172214]">
                    {t.modals.recommendedLabel}{' '}
                    {(loc?.plants ?? idea.plants).join(' · ')}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab('finder')}
                  className="px-5 py-2.5 rounded-full bg-[#969a7c] text-white text-[13px] font-semibold hover:bg-[#828668] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {t.modals.matchPlants}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </ModalShell>
  );
}

/* 3. WATCH TUTORIAL MODAL */
const TUTORIAL_IMAGES = [
  './assets/gardenia/hero-leaves.jpg',
  './assets/gardenia/plant-3.jpg',
  './assets/gardenia/hero-tutorial-rose.jpg',
] as const;

export function TutorialModal({
  locale,
  onClose,
}: {
  locale: Locale;
  onClose: () => void;
}) {
  const [chapterIndex, setChapterIndex] = useState(0);
  const t = TRANSLATIONS[locale];
  const chapters = t.tutorialChapters;
  const current = chapters[chapterIndex] ?? chapters[0];
  const currentImage = TUTORIAL_IMAGES[chapterIndex] ?? TUTORIAL_IMAGES[0];

  return (
    <ModalShell
      title={t.modals.tutorialTitle}
      subtitle={t.modals.tutorialSubtitle}
      closeLabel={`${t.modals.closePrefix} ${t.modals.tutorialTitle}`}
      onClose={onClose}
      maxWidthClass="max-w-[700px]"
    >
      <div className="space-y-6">
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#172214]">
          <img
            src={currentImage}
            alt={current.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#172214]/85 via-[#172214]/25 to-transparent flex flex-col justify-end p-6 text-white">
            <p className="text-[12px] text-white/80 tabular-nums">
              {t.modals.chapterLabel} {current.step} · {current.duration}
            </p>
            <h3 className="mt-1 text-[22px] font-bold leading-snug">
              {current.title}
            </h3>
            <p className="mt-2 text-[14px] leading-[1.65] text-white/88 max-w-[560px]">
              {current.notes}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {chapters.map((chap, idx) => (
            <button
              key={chap.step}
              type="button"
              onClick={() => setChapterIndex(idx)}
              className={`p-4 text-start border transition-colors cursor-pointer ${
                idx === chapterIndex
                  ? 'bg-[#172214] text-white border-[#172214]'
                  : 'bg-white text-[#172214] border-[#172214]/12 hover:border-[#969a7c]'
              }`}
            >
              <span
                className={`text-[11px] font-semibold tabular-nums ${
                  idx === chapterIndex ? 'text-[#c5caa0]' : 'text-[#787878]'
                }`}
              >
                {chap.step} · {chap.duration}
              </span>
              <p className="mt-1 text-[13px] font-semibold leading-snug">
                {chap.title}
              </p>
            </button>
          ))}
        </div>
      </div>
    </ModalShell>
  );
}

/* 4. CONTACT US MODAL */
export function ContactModal({
  locale,
  onClose,
}: {
  locale: Locale;
  onClose: () => void;
}) {
  const [form, setForm] = useState<ContactFormInput>({
    name: '',
    email: '',
    message: '',
  });
  const [errorFields, setErrorFields] = useState<{
    name?: boolean;
    email?: 'empty' | 'invalid';
    message?: boolean;
  }>({});
  const [submitted, setSubmitted] = useState(false);

  const t = TRANSLATIONS[locale];

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const check = validateContactForm(form);
    if (!check.valid) {
      setErrorFields({
        name: Boolean(check.errors.name),
        email: check.errors.email
          ? !form.email.trim()
            ? 'empty'
            : 'invalid'
          : undefined,
        message: Boolean(check.errors.message),
      });
      return;
    }
    setErrorFields({});
    setSubmitted(true);
  };

  return (
    <ModalShell
      title={t.modals.contactTitle}
      subtitle={t.modals.contactSubtitle}
      closeLabel={`${t.modals.closePrefix} ${t.modals.contactTitle}`}
      onClose={onClose}
      maxWidthClass="max-w-[540px]"
    >
      {submitted ? (
        <div className="bg-white p-8 text-center border border-[#172214]/10">
          <div className="w-12 h-12 rounded-full bg-[#969a7c] text-white flex items-center justify-center mx-auto">
            <Check className="w-6 h-6" aria-hidden="true" />
          </div>
          <h3 className="mt-4 text-[22px] font-bold text-[#172214]">
            {t.modals.contactSuccessTitle}
          </h3>
          <p className="mt-2 text-[14px] leading-[1.7] text-[#666666]">
            {t.modals.contactSuccessBody(form.name.trim(), form.email.trim())}
          </p>
          <button
            type="button"
            onClick={onClose}
            className="mt-6 px-7 py-3 rounded-full bg-[#172214] text-white text-[14px] font-semibold hover:bg-[#273822] transition-colors cursor-pointer"
          >
            {t.modals.backToGardenia}
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div>
            <label
              htmlFor="contact-name"
              className="block text-[13px] font-semibold text-[#172214] mb-1.5"
            >
              {t.modals.fullNameLabel}
            </label>
            <input
              id="contact-name"
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder={t.modals.fullNamePlaceholder}
              className="w-full px-4 py-3 bg-white border border-[#172214]/15 text-[14px] text-[#172214] focus:outline-none focus:border-[#172214]"
            />
            {errorFields.name && (
              <p role="alert" className="mt-1 text-[12px] text-[#c2410c]">
                {t.modals.contactErrors.name}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="block text-[13px] font-semibold text-[#172214] mb-1.5"
            >
              {t.modals.emailAddressLabel}
            </label>
            <input
              id="contact-email"
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder={t.modals.emailAddressPlaceholder}
              className="w-full px-4 py-3 bg-white border border-[#172214]/15 text-[14px] text-[#172214] focus:outline-none focus:border-[#172214]"
            />
            {errorFields.email && (
              <p role="alert" className="mt-1 text-[12px] text-[#c2410c]">
                {errorFields.email === 'empty'
                  ? t.modals.contactErrors.emailEmpty
                  : t.modals.contactErrors.emailInvalid}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="block text-[13px] font-semibold text-[#172214] mb-1.5"
            >
              {t.modals.messageLabel}
            </label>
            <textarea
              id="contact-message"
              rows={4}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder={t.modals.messagePlaceholder}
              className="w-full px-4 py-3 bg-white border border-[#172214]/15 text-[14px] text-[#172214] focus:outline-none focus:border-[#172214] resize-none"
            />
            {errorFields.message && (
              <p role="alert" className="mt-1 text-[12px] text-[#c2410c]">
                {t.modals.contactErrors.message}
              </p>
            )}
          </div>

          <div className="pt-2 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-3 rounded-full border border-[#172214]/20 text-[14px] font-medium text-[#172214] hover:bg-white transition-colors cursor-pointer"
            >
              {t.modals.cancel}
            </button>
            <button
              type="submit"
              className="px-7 py-3 rounded-full bg-[#172214] text-white text-[14px] font-semibold hover:bg-[#273822] transition-colors cursor-pointer"
            >
              {t.modals.sendMessage}
            </button>
          </div>
        </form>
      )}
    </ModalShell>
  );
}
