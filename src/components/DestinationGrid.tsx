import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Heart,
  Star,
  Clock,
  MapPin,
  CloudSun,
  Users,
  ArrowUpRight,
  FilterX,
  Compass,
  ArrowRight,
  Globe2,
  Search,
  X,
} from 'lucide-react';
import {
  Destination,
  DestinationCategory,
  SupportedLanguage,
  SupportedCurrency,
} from '../types';
import { translations } from '../i18n/translations';
import { formatCurrency } from '../utils/formatters';

interface DestinationGridProps {
  destinations: Destination[];
  selectedCategory: DestinationCategory;
  onSelectCategory: (category: DestinationCategory) => void;
  currentLang: SupportedLanguage;
  currentCurrency: SupportedCurrency;
  onSelectDestination: (dest: Destination) => void;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onResetFilters: () => void;
  hasActiveFilters: boolean;
  onViewAllCountries?: () => void;
}

export const DestinationGrid: React.FC<DestinationGridProps> = ({
  destinations,
  selectedCategory,
  onSelectCategory,
  currentLang,
  currentCurrency,
  onSelectDestination,
  favorites,
  onToggleFavorite,
  onResetFilters,
  hasActiveFilters,
  onViewAllCountries,
}) => {
  const t = translations[currentLang];

  const categories: { key: DestinationCategory; label: string }[] = [
    { key: 'all', label: t.categories.all },
    { key: 'cultural', label: t.categories.cultural },
    { key: 'beach', label: t.categories.beach },
    { key: 'mountain', label: t.categories.mountain },
    { key: 'arctic', label: t.categories.arctic },
    { key: 'adventure', label: t.categories.adventure },
    { key: 'luxury', label: t.categories.luxury },
  ];

  const uniqueCountriesCount = new Set(destinations.map((d) => d.country)).size;

  // Country input field state
  const [countryInput, setCountryInput] = useState('');

  // Compute normalized country input & filtered destinations
  const normalizedCountry = countryInput.trim().toLowerCase();

  const displayDestinations = useMemo(() => {
    if (!normalizedCountry) {
      return destinations;
    }

    return destinations.filter((dest) => {
      const country = dest.country.toLowerCase();

      // Direct match or partial match
      if (country.includes(normalizedCountry)) return true;

      // Smart synonyms and aliases
      if (
        (normalizedCountry === 'usa' ||
          normalizedCountry === 'united states' ||
          normalizedCountry === 'america' ||
          normalizedCountry === 'us') &&
        country.includes('usa')
      ) {
        return true;
      }
      if (
        (normalizedCountry === 'dubai' ||
          normalizedCountry === 'uae' ||
          normalizedCountry === 'emirates' ||
          normalizedCountry === 'united arab emirates') &&
        (country.includes('dubai') || country.includes('uae'))
      ) {
        return true;
      }
      if (
        (normalizedCountry === 'germany' ||
          normalizedCountry === 'deutschland' ||
          normalizedCountry === 'de') &&
        country.includes('germany')
      ) {
        return true;
      }
      if (
        (normalizedCountry === 'china' ||
          normalizedCountry === 'chine' ||
          normalizedCountry === 'cn' ||
          normalizedCountry === 'prc') &&
        country.includes('china')
      ) {
        return true;
      }
      if (
        (normalizedCountry === 'portugal' ||
          normalizedCountry === 'pt') &&
        country.includes('portugal')
      ) {
        return true;
      }
      if (
        (normalizedCountry === 'luksemburg' ||
          normalizedCountry === 'luxembourg' ||
          normalizedCountry === 'luxemburg' ||
          normalizedCountry === 'lu') &&
        country.includes('luxembourg')
      ) {
        return true;
      }
      if (
        (normalizedCountry === 'turkey' ||
          normalizedCountry === 'turkiye' ||
          normalizedCountry === 'türkiye' ||
          normalizedCountry === 'turk' ||
          normalizedCountry === 'tr') &&
        country.includes('turkey')
      ) {
        return true;
      }
      if (
        (normalizedCountry === 'golland' ||
          normalizedCountry === 'gollandiya' ||
          normalizedCountry === 'holland' ||
          normalizedCountry === 'netherlands' ||
          normalizedCountry === 'nederland' ||
          normalizedCountry === 'dutch' ||
          normalizedCountry === 'nl') &&
        country.includes('netherlands')
      ) {
        return true;
      }
      if (
        (normalizedCountry === 'uk' ||
          normalizedCountry === 'britain' ||
          normalizedCountry === 'england') &&
        country.includes('kingdom')
      ) {
        return true;
      }

      // Check destination name for country mentions
      if (dest.name.toLowerCase().includes(normalizedCountry)) return true;

      return false;
    });
  }, [destinations, normalizedCountry]);

  return (
    <section id="destinations-section" className="py-20 bg-slate-50 dark:bg-[#0b1120] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 dark:bg-teal-950/50 border border-teal-200 dark:border-teal-800 text-teal-700 dark:text-teal-300 text-xs font-semibold mb-3">
              <Compass className="w-3.5 h-3.5" />
              <span>{t.destinations.tag}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {t.destinations.title}
            </h2>
            <p className="mt-2 text-slate-600 dark:text-slate-400 max-w-xl text-sm sm:text-base">
              {t.destinations.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {t.destinations.filterCount.replace('{count}', displayDestinations.length.toString())}
            </div>

            {onViewAllCountries && (
              <button
                onClick={onViewAllCountries}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-teal-600/10 hover:bg-teal-600/20 text-teal-700 dark:text-teal-300 text-xs font-bold transition-all"
              >
                <Globe2 className="w-3.5 h-3.5" />
                <span>All {uniqueCountriesCount} Countries</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Category Pills Slider */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-6 no-scrollbar">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.key;
            return (
              <button
                key={cat.key}
                id={`category-btn-${cat.key}`}
                onClick={() => onSelectCategory(cat.key)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-200 flex items-center gap-2 ${
                  isSelected
                    ? 'bg-slate-900 dark:bg-teal-500 text-white shadow-md'
                    : 'bg-white dark:bg-slate-800/90 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700/60 border border-slate-200/80 dark:border-slate-700/60'
                }`}
              >
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Country Search Input Field directly above the cards */}
        <div className="mb-8 p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm transition-all">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
            <label
              htmlFor="country-trip-input"
              className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white"
            >
              <Globe2 className="w-4 h-4 text-teal-600 dark:text-teal-400" />
              <span>Enter Country Name</span>
              <span className="text-xs font-normal text-slate-500 dark:text-slate-400">
                (Type a country to instantly reveal its trip)
              </span>
            </label>

            {countryInput && (
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 border border-teal-200 dark:border-teal-800">
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-pulse" />
                  <span>
                    Showing trip{displayDestinations.length === 1 ? '' : 's'} for:{' '}
                    <strong>{countryInput}</strong> ({displayDestinations.length} found)
                  </span>
                </span>
                <button
                  onClick={() => setCountryInput('')}
                  className="text-xs text-teal-600 dark:text-teal-400 hover:underline font-semibold cursor-pointer"
                >
                  Show all
                </button>
              </div>
            )}
          </div>

          <div className="relative flex items-center">
            <div className="absolute left-4 pointer-events-none text-slate-400 dark:text-slate-500">
              <Search className="w-4 h-4 text-teal-600 dark:text-teal-400" />
            </div>

            <input
              id="country-trip-input"
              type="text"
              value={countryInput}
              onChange={(e) => setCountryInput(e.target.value)}
              placeholder="Enter country name (e.g. Portugal, China, USA, Germany, Dubai, Liechtenstein, Japan...)"
              className="w-full pl-11 pr-24 py-3 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 text-sm font-medium text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500 transition-all"
            />

            {countryInput && (
              <button
                onClick={() => setCountryInput('')}
                className="absolute right-3 p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-200/60 dark:hover:bg-slate-700 transition-colors"
                title="Clear country input"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Quick Clickable Country Shortcuts */}
          <div className="mt-3 flex items-center gap-1.5 overflow-x-auto pb-1 text-xs no-scrollbar">
            <span className="text-slate-600 dark:text-slate-400 whitespace-nowrap text-[11px] font-medium mr-1">
              Quick select:
            </span>
            {[
              'Luxembourg',
              'Turkey',
              'Netherlands',
              'Portugal',
              'China',
              'USA',
              'Dubai (UAE)',
              'Germany',
              'Liechtenstein',
              'Jordan',
              'Thailand',
              'Japan',
              'Switzerland',
              'Italy',
              'Peru',
            ].map((cName) => {
              const isActive =
                countryInput.toLowerCase() === cName.toLowerCase() ||
                (cName === 'Dubai (UAE)' && countryInput.toLowerCase() === 'dubai') ||
                (cName === 'Luxembourg' && (countryInput.toLowerCase() === 'luksemburg' || countryInput.toLowerCase() === 'luxembourg')) ||
                (cName === 'Netherlands' && (countryInput.toLowerCase() === 'golland' || countryInput.toLowerCase() === 'holland'));
              return (
                <button
                  key={cName}
                  onClick={() => setCountryInput(isActive ? '' : cName)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                    isActive
                      ? 'bg-teal-600 text-white shadow-sm font-semibold'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-teal-50 hover:text-teal-700 dark:hover:bg-slate-700'
                  }`}
                >
                  {cName}
                </button>
              );
            })}
          </div>
        </div>

        {/* Destination Cards Grid */}
        {displayDestinations.length > 0 ? (
          <div>
            <motion.div
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              <AnimatePresence mode="popLayout">
                {displayDestinations.map((dest, idx) => {
                  const isFavorite = favorites.includes(dest.id);

                  return (
                    <motion.div
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.35, delay: idx * 0.05 }}
                      key={dest.id}
                      id={`destination-card-${dest.id}`}
                      onClick={() => onSelectDestination(dest)}
                      className="group cursor-pointer rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-sm hover:shadow-xl hover:border-teal-500/40 dark:hover:border-teal-500/40 transition-all duration-300 overflow-hidden flex flex-col justify-between"
                    >
                      {/* Image Header with Badge & Heart */}
                      <div className="relative aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-slate-800">
                        <img
                          src={dest.heroImage}
                          alt={`${dest.name} - ${dest.country}`}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=80';
                          }}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent opacity-80" />

                        {/* Country & Region Badge */}
                        <div className="absolute top-3.5 left-3.5 flex items-center gap-1.5">
                          <span className="px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider bg-slate-950/70 backdrop-blur-md text-white border border-white/10">
                            {dest.country}
                          </span>
                          <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-teal-600/90 text-white">
                            {dest.region}
                          </span>
                        </div>

                        {/* Favorite Button */}
                        <button
                          id={`favorite-btn-${dest.id}`}
                          aria-label={isFavorite ? t.destinations.savedFavorite : t.destinations.saveFavorite}
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleFavorite(dest.id);
                          }}
                          className={`absolute top-3.5 right-3.5 p-2 rounded-full backdrop-blur-md transition-all ${
                            isFavorite
                              ? 'bg-rose-500 text-white shadow-md'
                              : 'bg-black/30 text-white/90 hover:bg-black/50 hover:text-white'
                          }`}
                        >
                          <Heart className={`w-4 h-4 ${isFavorite ? 'fill-white' : ''}`} />
                        </button>

                        {/* Weather Badge */}
                        <div className="absolute bottom-3 left-3.5 flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-black/40 backdrop-blur-md text-slate-200 text-[11px]">
                          <CloudSun className="w-3.5 h-3.5 text-amber-300" />
                          <span>{dest.weatherTemp}</span>
                        </div>

                        {/* Rating Badge */}
                        <div className="absolute bottom-3 right-3.5 flex items-center gap-1 px-2 py-0.5 rounded-md bg-black/40 backdrop-blur-md text-white text-[11px] font-bold">
                          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                          <span>{dest.rating}</span>
                          <span className="text-[10px] text-slate-300 font-normal">
                            ({dest.reviewCount})
                          </span>
                        </div>
                      </div>

                      {/* Content Body */}
                      <div className="p-5 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400 mb-2">
                            <span className="flex items-center gap-1">
                              <Clock className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                              <span>
                                {dest.durationDays} {t.destinations.days}
                              </span>
                            </span>
                            <span>•</span>
                            <span className="flex items-center gap-1">
                              <Users className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                              <span>{dest.groupSize}</span>
                            </span>
                          </div>

                          <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors line-clamp-1">
                            {dest.name}
                          </h3>

                          <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                            {dest.tagline}
                          </p>
                        </div>

                        {/* Price & CTA Button */}
                        <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
                          <div>
                            <div className="text-[10px] uppercase font-semibold text-slate-400 tracking-wider">
                              {t.destinations.fromPrice}
                            </div>
                            <div className="text-base font-extrabold text-slate-900 dark:text-white">
                              {formatCurrency(dest.pricePerPerson, currentCurrency)}{' '}
                              <span className="text-[11px] font-normal text-slate-500 dark:text-slate-400">
                                / {t.destinations.perPerson}
                              </span>
                            </div>
                          </div>

                          <button
                            id={`view-itinerary-${dest.id}`}
                            onClick={(e) => {
                              e.stopPropagation();
                              onSelectDestination(dest);
                            }}
                            className="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 group-hover:bg-teal-600 dark:group-hover:bg-teal-500 text-slate-700 dark:text-slate-200 group-hover:text-white text-xs font-semibold transition-all flex items-center gap-1"
                          >
                            <span>{t.destinations.viewDetails}</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </motion.div>

            {/* Bottom View All Link Banner */}
            {onViewAllCountries && (
              <div className="mt-12 text-center">
                <button
                  onClick={onViewAllCountries}
                  className="px-7 py-3 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-xs font-bold hover:border-teal-500 hover:text-teal-600 dark:hover:text-teal-400 shadow-sm transition-all inline-flex items-center gap-2"
                >
                  <Globe2 className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                  <span>View All {uniqueCountriesCount} Countries & Expeditions in Full Catalog</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        ) : (
          /* Empty Search State */
          <div className="py-16 text-center max-w-md mx-auto">
            <div className="w-16 h-16 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-400 flex items-center justify-center mx-auto mb-4">
              <FilterX className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-2">
              {countryInput ? `No trip found for "${countryInput}"` : t.destinations.noResultsTitle}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">
              {countryInput
                ? `We couldn't find a listed trip matching "${countryInput}". Try selecting one of our ${uniqueCountriesCount} featured countries such as USA, Germany, Dubai, Japan, Jordan, or Switzerland.`
                : t.destinations.noResultsDesc}
            </p>
            <button
              id="reset-filters-btn"
              onClick={() => {
                setCountryInput('');
                onResetFilters();
              }}
              className="px-5 py-2.5 rounded-xl bg-teal-600 text-white text-xs font-semibold shadow-md hover:bg-teal-700 transition-colors cursor-pointer"
            >
              {countryInput ? 'Clear Country Filter' : t.destinations.resetFilters}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
