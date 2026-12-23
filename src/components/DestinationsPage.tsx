import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search,
  SlidersHorizontal,
  MapPin,
  Clock,
  Users,
  Star,
  Heart,
  ChevronRight,
  Globe2,
  Calendar,
  CloudSun,
  RotateCcw,
  Sparkles,
  ArrowUpDown,
  Filter,
} from 'lucide-react';
import {
  Destination,
  DestinationCategory,
  DestinationRegion,
  SupportedLanguage,
  SupportedCurrency,
} from '../types';
import { translations } from '../i18n/translations';
import { formatCurrency } from '../utils/formatters';

interface DestinationsPageProps {
  destinations: Destination[];
  currentLang: SupportedLanguage;
  currentCurrency: SupportedCurrency;
  onSelectDestination: (dest: Destination) => void;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onNavigateHome: () => void;
  onOpenPlanner: () => void;
}

export const DestinationsPage: React.FC<DestinationsPageProps> = ({
  destinations,
  currentLang,
  currentCurrency,
  onSelectDestination,
  favorites,
  onToggleFavorite,
  onNavigateHome,
  onOpenPlanner,
}) => {
  const t = translations[currentLang];

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCountry, setSelectedCountry] = useState<string>('all');
  const [selectedRegion, setSelectedRegion] = useState<DestinationRegion>('all');
  const [selectedCategory, setSelectedCategory] = useState<DestinationCategory>('all');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'duration' | 'rating'>('featured');

  // Extract unique sorted list of countries
  const countries = useMemo(() => {
    const list = Array.from(new Set(destinations.map((d) => d.country))).sort();
    return list;
  }, [destinations]);

  // Filtered & Sorted destinations
  const filtered = useMemo(() => {
    return destinations
      .filter((d) => {
        // Region filter
        if (selectedRegion !== 'all' && d.region !== selectedRegion) {
          return false;
        }
        // Country filter
        if (selectedCountry !== 'all' && d.country !== selectedCountry) {
          return false;
        }
        // Category filter
        if (selectedCategory !== 'all' && d.category !== selectedCategory) {
          return false;
        }
        // Search query
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase().trim();
          const matchName = d.name.toLowerCase().includes(q);
          const matchCountry = d.country.toLowerCase().includes(q);
          const matchTagline = d.tagline.toLowerCase().includes(q);
          const matchOverview = d.overview.toLowerCase().includes(q);
          const matchHighlights = d.highlights.some((h) => h.toLowerCase().includes(q));
          if (!matchName && !matchCountry && !matchTagline && !matchOverview && !matchHighlights) {
            return false;
          }
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.pricePerPerson - b.pricePerPerson;
        if (sortBy === 'price-desc') return b.pricePerPerson - a.pricePerPerson;
        if (sortBy === 'duration') return b.durationDays - a.durationDays;
        if (sortBy === 'rating') return b.rating - a.rating;
        // Default featured
        return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
      });
  }, [destinations, selectedRegion, selectedCountry, selectedCategory, searchQuery, sortBy]);

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedCountry !== 'all' ||
    selectedRegion !== 'all' ||
    selectedCategory !== 'all';

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCountry('all');
    setSelectedRegion('all');
    setSelectedCategory('all');
    setSortBy('featured');
  };

  const regions: { id: DestinationRegion; label: string }[] = [
    { id: 'all', label: 'All Continents' },
    { id: 'Europe', label: 'Europe' },
    { id: 'Asia', label: 'Asia' },
    { id: 'Africa', label: 'Africa' },
    { id: 'Americas', label: 'Americas' },
    { id: 'Oceania', label: 'Oceania' },
  ];

  const categories: { id: DestinationCategory; label: string }[] = [
    { id: 'all', label: t.categories.all },
    { id: 'cultural', label: t.categories.cultural },
    { id: 'mountain', label: t.categories.mountain },
    { id: 'beach', label: t.categories.beach },
    { id: 'arctic', label: t.categories.arctic },
    { id: 'adventure', label: t.categories.adventure },
    { id: 'luxury', label: t.categories.luxury },
  ];

  return (
    <div className="pt-32 sm:pt-36 pb-20 min-h-screen bg-slate-50 dark:bg-[#0b1120] transition-colors duration-300">
      {/* Header Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-4">
          <button onClick={onNavigateHome} className="hover:text-teal-600 dark:hover:text-teal-400 transition-colors">
            Home
          </button>
          <span>/</span>
          <span className="text-teal-600 dark:text-teal-400 font-semibold">All Destinations & Countries</span>
        </nav>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800 text-teal-700 dark:text-teal-300 text-xs font-semibold mb-2">
              <Globe2 className="w-3.5 h-3.5" />
              <span>{destinations.length} Curated Expeditions Across {countries.length} Countries</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Expedition Catalog
            </h1>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
              Explore meticulously crafted private and small-group journeys across every continent, led by native culture bearers and certified naturalists.
            </p>
          </div>

          <button
            onClick={onOpenPlanner}
            className="self-start md:self-auto px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold shadow-md shadow-teal-600/20 transition-all flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4" />
            <span>Customize Bespoke Route</span>
          </button>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          {/* Top row: Search input + Country select + Sort by */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
            {/* Search Input */}
            <div className="sm:col-span-6 relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by country, city, activity, or landscape (e.g., Japan, fjords, safari...)"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                >
                  ✕
                </button>
              )}
            </div>

            {/* Country Selector */}
            <div className="sm:col-span-3">
              <select
                id="country-filter-select"
                value={selectedCountry}
                onChange={(e) => setSelectedCountry(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
              >
                <option value="all">🌍 All Countries ({countries.length})</option>
                {countries.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort Dropdown */}
            <div className="sm:col-span-3">
              <div className="relative">
                <select
                  id="sort-by-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
                >
                  <option value="featured">✨ Sort: Curated / Featured</option>
                  <option value="price-asc">💵 Price: Low to High</option>
                  <option value="price-desc">💎 Price: High to Low</option>
                  <option value="duration">⏱ Duration: Longest First</option>
                  <option value="rating">★ Highest Rating</option>
                </select>
              </div>
            </div>
          </div>

          {/* Region Tabs */}
          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mr-1">
              Continent:
            </span>
            {regions.map((reg) => (
              <button
                key={reg.id}
                onClick={() => setSelectedRegion(reg.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  selectedRegion === reg.id
                    ? 'bg-teal-600 text-white shadow-sm'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {reg.label}
              </button>
            ))}

            {hasActiveFilters && (
              <button
                onClick={handleResetFilters}
                className="ml-auto flex items-center gap-1 px-3 py-1 rounded-lg text-xs text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset Filters</span>
              </button>
            )}
          </div>

          {/* Travel Category Pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mr-1">
              Style:
            </span>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold shadow-sm'
                    : 'bg-slate-100/70 dark:bg-slate-800/60 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results Count & Active Tags Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
        <div>
          Showing <span className="font-bold text-slate-900 dark:text-white">{filtered.length}</span> of {destinations.length} handcrafted expeditions
          {selectedCountry !== 'all' && (
            <span className="ml-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-teal-100 dark:bg-teal-900/50 text-teal-800 dark:text-teal-200 font-semibold">
              <MapPin className="w-3 h-3" />
              {selectedCountry}
            </span>
          )}
        </div>
      </div>

      {/* Expeditions Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {filtered.length === 0 ? (
          <div className="text-center py-20 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 max-w-md mx-auto">
            <div className="w-12 h-12 rounded-full bg-teal-50 dark:bg-teal-950/60 text-teal-600 dark:text-teal-400 flex items-center justify-center mx-auto mb-4">
              <MapPin className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1">
              No matching expeditions found
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">
              Try changing or resetting your search parameters, selected country, or category.
            </p>
            <button
              onClick={handleResetFilters}
              className="px-5 py-2 rounded-xl bg-teal-600 text-white text-xs font-semibold hover:bg-teal-700 transition-colors inline-flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset all filters</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((dest, index) => {
              const isFav = favorites.includes(dest.id);
              return (
                <motion.article
                  key={dest.id}
                  id={`destination-card-${dest.id}`}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: index * 0.04 }}
                  className="group flex flex-col rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-xl hover:border-teal-500/40 dark:hover:border-teal-500/40 transition-all duration-300 overflow-hidden"
                >
                  {/* Card Image Banner */}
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
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent opacity-80" />

                    {/* Country & Region Badge */}
                    <div className="absolute top-3.5 left-3.5 flex items-center gap-1.5">
                      <span className="px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider bg-slate-950/70 backdrop-blur-md text-white border border-white/10">
                        {dest.country}
                      </span>
                      <span className="px-2 py-1 rounded-md text-[10px] font-semibold uppercase tracking-wider bg-teal-600/90 backdrop-blur-md text-white">
                        {dest.region}
                      </span>
                    </div>

                    {/* Bookmark / Favorite button */}
                    <button
                      id={`fav-btn-${dest.id}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleFavorite(dest.id);
                      }}
                      aria-label="Save to favorites"
                      className={`absolute top-3.5 right-3.5 p-2 rounded-full backdrop-blur-md transition-all ${
                        isFav
                          ? 'bg-rose-500 text-white shadow-md'
                          : 'bg-black/40 text-white/90 hover:bg-black/60 hover:text-white'
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${isFav ? 'fill-white' : ''}`} />
                    </button>

                    {/* Weather badge */}
                    <div className="absolute bottom-3 left-3.5 flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-black/40 backdrop-blur-md text-slate-200 text-[11px]">
                      <CloudSun className="w-3.5 h-3.5 text-amber-300" />
                      <span>{dest.weatherTemp}</span>
                    </div>

                    {/* Star Rating */}
                    <div className="absolute bottom-3 right-3.5 flex items-center gap-1 px-2 py-0.5 rounded-md bg-black/40 backdrop-blur-md text-white text-[11px] font-bold">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      <span>{dest.rating}</span>
                      <span className="text-[10px] text-slate-300 font-normal">({dest.reviewCount})</span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors line-clamp-1">
                        {dest.name}
                      </h3>

                      <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                        {dest.tagline}
                      </p>

                      {/* Meta Tags: Duration, Group Size, Season */}
                      <div className="mt-3.5 pt-3 border-t border-slate-100 dark:border-slate-800/80 grid grid-cols-3 gap-2 text-[11px] text-slate-600 dark:text-slate-400">
                        <div className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400 shrink-0" />
                          <span>{dest.durationDays} {t.destinations.days}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Users className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400 shrink-0" />
                          <span className="truncate">{dest.groupSize}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400 shrink-0" />
                          <span className="truncate">{dest.difficulty}</span>
                        </div>
                      </div>
                    </div>

                    {/* Pricing & CTA */}
                    <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                      <div>
                        <div className="text-[10px] text-slate-400 uppercase tracking-wider">
                          {t.destinations.fromPrice}
                        </div>
                        <div className="text-base font-extrabold text-slate-900 dark:text-white">
                          {formatCurrency(dest.pricePerPerson, currentCurrency)}{' '}
                          <span className="text-[10px] font-normal text-slate-500">
                            / person
                          </span>
                        </div>
                      </div>

                      <button
                        id={`explore-dest-btn-${dest.id}`}
                        onClick={() => onSelectDestination(dest)}
                        className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-teal-600 hover:text-white dark:hover:bg-teal-600 text-slate-800 dark:text-slate-200 text-xs font-bold transition-all flex items-center gap-1 group-hover:bg-teal-600 group-hover:text-white"
                      >
                        <span>{t.destinations.viewDetails}</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
