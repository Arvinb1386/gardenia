import { Heart } from 'lucide-react';
import type { PlantItem } from '../data/plants';
import { TRANSLATIONS, type Locale } from '../i18n/translations';
import { SpinPetalMark, WordReveal, useSectionInView } from './MotionPrimitives';

interface NewPlantsSectionProps {
  locale: Locale;
  plants: readonly PlantItem[];
  favorites: readonly string[];
  onToggleFavorite: (plantId: string) => void;
  onSelectPlant: (plant: PlantItem) => void;
}

const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';

export function NewPlantsSection({
  locale,
  plants,
  favorites,
  onToggleFavorite,
  onSelectPlant,
}: NewPlantsSectionProps) {
  const { ref, inView } = useSectionInView(0.16);
  const t = TRANSLATIONS[locale];
  const isRtl = locale === 'fa';

  return (
    <section
      ref={ref}
      id="new-plants"
      className="bg-[#eeeeee] text-[#172214] py-20 lg:py-24 overflow-x-clip"
    >
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-14">
        {/* Header Row */}
        <div className="flex items-center justify-between gap-6 mb-14 lg:mb-16">
          <WordReveal
            as="h2"
            active={inView}
            baseDelayMs={60}
            wordStaggerMs={100}
            lines={t.newPlants.headlineLines}
            className={`font-display font-black text-[#172214] ${
              isRtl
                ? 'text-[42px] sm:text-[54px] lg:text-[62px] leading-[1.24]'
                : 'text-[44px] sm:text-[58px] lg:text-[68px] leading-[1.03] tracking-[-0.02em]'
            }`}
          />

          <div className="shrink-0">
            <SpinPetalMark
              active={inView}
              delayMs={240}
              className="w-11 h-11 lg:w-12 lg:h-12 text-[#172214]"
            />
          </div>
        </div>

        {/* 4-Column Staggered Plant Cards: White Cards Rise -> Photos Wipe Top-to-Bottom -> Hearts Pop In */}
        <div
          data-testid="new-plants-grid"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-start"
        >
          {plants.map((plant, index) => {
            const isFavorited = favorites.includes(plant.id);
            const localizedPlant = t.plants[plant.id];
            const displayName = localizedPlant?.name ?? plant.name;
            const displaySubtitle = localizedPlant?.subtitle ?? plant.subtitle;
            const cardDelay = 160 + index * 115;
            const photoDelay = cardDelay + 240;
            const heartDelay = photoDelay + 420;
            const textDelay = photoDelay + 340;

            const favAria = isRtl
              ? `${isFavorited ? t.newPlants.removeFavPrefix : t.newPlants.saveFavPrefix} ${displayName}`
              : `${isFavorited ? t.newPlants.removeFavPrefix : t.newPlants.saveFavPrefix} ${displayName} (${plant.scientificName}) ${isFavorited ? 'from' : 'to'} ${t.newPlants.favSuffix}`;

            return (
              <div
                key={plant.id}
                style={{
                  transitionDelay: `${cardDelay}ms`,
                  transitionTimingFunction: EASE,
                }}
                className={`transition-[transform,opacity] duration-[780ms] will-change-transform ${
                  plant.staggered ? 'lg:mt-14' : ''
                } ${
                  inView
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-16'
                }`}
              >
                <article className="bg-white group transition-transform duration-300 hover:-translate-y-1">
                  {/* Plant Photograph wipes downward from top edge + subtle zoom settle */}
                  <div className="relative aspect-[292/386] w-full overflow-hidden bg-white">
                    <button
                      type="button"
                      onClick={() => onSelectPlant(plant)}
                      aria-label={`${t.newPlants.inspectCarePrefix} ${displayName} (${plant.scientificName})`}
                      style={{
                        clipPath: inView
                          ? 'inset(0% 0% 0% 0%)'
                          : 'inset(0% 0% 100% 0%)',
                        transition: `clip-path 860ms ${EASE} ${photoDelay}ms`,
                      }}
                      className="block w-full h-full text-start cursor-pointer bg-[#1a2b16] focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-white"
                    >
                      <img
                        src={plant.image}
                        alt={`${displayName} — ${plant.scientificName}`}
                        referrerPolicy="no-referrer"
                        style={{
                          transition: `transform 1000ms ${EASE} ${photoDelay}ms`,
                        }}
                        className={`w-full h-full object-cover group-hover:scale-105 ${
                          inView ? 'scale-100' : 'scale-115'
                        }`}
                      />
                    </button>

                    {/* Frosted Glass Heart Circle pops in right after photo finishes wiping */}
                    <button
                      type="button"
                      onClick={() => onToggleFavorite(plant.id)}
                      aria-pressed={isFavorited}
                      aria-label={favAria}
                      style={{
                        transitionDelay: `${heartDelay}ms`,
                        transitionTimingFunction: EASE,
                      }}
                      className={`absolute top-4 end-4 z-10 w-[56px] h-[56px] rounded-full bg-white/18 backdrop-blur-md border border-white/40 text-white flex items-center justify-center transition-[transform,opacity,background-color] duration-500 hover:bg-white/28 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white cursor-pointer ${
                        inView
                          ? 'opacity-100 scale-100'
                          : 'opacity-0 scale-[0.25]'
                      }`}
                    >
                      <Heart
                        className={`w-[20px] h-[20px] transition-transform duration-200 ${
                          isFavorited
                            ? 'fill-white text-white scale-110'
                            : 'text-white'
                        }`}
                        strokeWidth={1.7}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  {/* Clean White Footer Block fades up sequentially */}
                  <button
                    type="button"
                    onClick={() => onSelectPlant(plant)}
                    style={{
                      transitionDelay: `${textDelay}ms`,
                      transitionTimingFunction: EASE,
                    }}
                    className={`w-full text-start px-5 py-6 block cursor-pointer transition-[opacity,transform] duration-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#172214] ${
                      inView
                        ? 'opacity-100 translate-y-0'
                        : 'opacity-0 translate-y-3'
                    }`}
                  >
                    <h3 className="text-[20px] font-semibold leading-snug text-[#172214] group-hover:text-[#354c2e] transition-colors">
                      {displayName}
                    </h3>
                    <p className="mt-1.5 text-[13px] text-[#787878]">
                      {displaySubtitle}
                    </p>
                  </button>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
