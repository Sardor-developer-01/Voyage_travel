import React from 'react';
import { motion } from 'motion/react';
import {
  Heart,
  MapPin,
  Clock,
  Star,
  Trash2,
  ArrowRight,
  Compass,
  Calendar,
  DollarSign,
  Users,
  ChevronRight,
} from 'lucide-react';
import { Destination, SupportedLanguage, SupportedCurrency } from '../types';
import { translations } from '../i18n/translations';
import { formatCurrency } from '../utils/formatters';

interface SavedPageProps {
  destinations: Destination[];
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onSelectDestination: (dest: Destination) => void;
  currentLang: SupportedLanguage;
  currentCurrency: SupportedCurrency;
  onNavigateHome: () => void;
  onExploreDestinations: () => void;
  onOpenPlanner: () => void;
}

export const SavedPage: React.FC<SavedPageProps> = ({
  destinations,
  favorites,
  onToggleFavorite,
  onSelectDestination,
  currentLang,
  currentCurrency,
  onNavigateHome,
  onExploreDestinations,
  onOpenPlanner,
}) => {
  const t = translations[currentLang];

  const savedDestinations = destinations.filter((d) => favorites.includes(d.id));

  // Quick calculation stats
  const totalDays = savedDestinations.reduce((acc, d) => acc + d.durationDays, 0);
  const totalCountries = Array.from(new Set(savedDestinations.map((d) => d.country))).length;

  return (
    <div className="pt-32 sm:pt-36 pb-20 min-h-screen bg-slate-50 dark:bg-[#0b1120] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-4">
          <button onClick={onNavigateHome} className="hover:text-teal-600 dark:hover:text-teal-400 transition-colors">
            Home
          </button>
          <span>/</span>
          <span className="text-teal-600 dark:text-teal-400 font-semibold">Your Saved Wishlist</span>
        </nav>

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-xs font-semibold mb-2">
              <Heart className="w-3.5 h-3.5 fill-rose-500" />
              <span>Saved Expedition Portfolio ({savedDestinations.length})</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Curated Wishlist
            </h1>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
              Compare your saved dream routes, review pricing in real time, and request personalized departures.
            </p>
          </div>

          {savedDestinations.length > 0 && (
            <div className="flex items-center gap-3">
              <button
                onClick={onOpenPlanner}
                className="px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold shadow-md transition-all flex items-center gap-2"
              >
                <span>Customize These in Planner</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>

        {/* If empty */}
        {savedDestinations.length === 0 ? (
          <div className="text-center py-20 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 max-w-md mx-auto">
            <div className="w-16 h-16 rounded-full bg-rose-50 dark:bg-rose-950/60 text-rose-500 flex items-center justify-center mx-auto mb-4">
              <Heart className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
              Your wishlist is currently empty
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-6 leading-relaxed">
              Explore our 19 curated expeditions across 19 countries and click the heart icon on any card to save it for easy comparison.
            </p>
            <button
              onClick={onExploreDestinations}
              className="px-6 py-3 rounded-xl bg-teal-600 text-white text-xs font-bold hover:bg-teal-700 transition-colors inline-flex items-center gap-2 shadow-md"
            >
              <Compass className="w-4 h-4" />
              <span>Explore All Expeditions</span>
            </button>
          </div>
        ) : (
          <div className="space-y-10">
            {/* Summary Highlights Pill Box */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
              <div className="text-center sm:text-left">
                <div className="text-xs text-slate-400">Bookmarked Journeys</div>
                <div className="text-2xl font-extrabold text-slate-900 dark:text-white mt-0.5">
                  {savedDestinations.length}
                </div>
              </div>
              <div className="text-center sm:text-left">
                <div className="text-xs text-slate-400">Total Countries</div>
                <div className="text-2xl font-extrabold text-teal-600 dark:text-teal-400 mt-0.5">
                  {totalCountries}
                </div>
              </div>
              <div className="text-center sm:text-left">
                <div className="text-xs text-slate-400">Combined Travel Days</div>
                <div className="text-2xl font-extrabold text-slate-900 dark:text-white mt-0.5">
                  {totalDays} days
                </div>
              </div>
              <div className="text-center sm:text-left">
                <div className="text-xs text-slate-400">Average Rating</div>
                <div className="text-2xl font-extrabold text-amber-500 mt-0.5 flex items-center justify-center sm:justify-start gap-1">
                  <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
                  <span>
                    {(
                      savedDestinations.reduce((acc, d) => acc + d.rating, 0) /
                      savedDestinations.length
                    ).toFixed(2)}
                  </span>
                </div>
              </div>
            </div>

            {/* List of Saved Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {savedDestinations.map((dest) => (
                <motion.div
                  key={dest.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="group flex flex-col rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden"
                >
                  {/* Image banner */}
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img
                      src={dest.heroImage}
                      alt={`${dest.name} - ${dest.country}`}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 flex items-center gap-1.5">
                      <span className="px-2.5 py-1 rounded text-[10px] font-bold uppercase bg-slate-950/80 text-white">
                        {dest.country}
                      </span>
                      <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-teal-600 text-white">
                        {dest.region}
                      </span>
                    </div>

                    <button
                      onClick={() => onToggleFavorite(dest.id)}
                      className="absolute top-3 right-3 p-2 rounded-full bg-rose-500 text-white shadow-md hover:bg-rose-600 transition-colors"
                      title="Remove from saved"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Body */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-base font-bold text-slate-900 dark:text-white line-clamp-1 mb-1">
                        {dest.name}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed mb-4">
                        {dest.tagline}
                      </p>

                      <div className="space-y-1.5 text-xs text-slate-600 dark:text-slate-400 pt-3 border-t border-slate-100 dark:border-slate-800">
                        <div className="flex items-center justify-between">
                          <span className="text-slate-400">Duration:</span>
                          <span className="font-semibold text-slate-800 dark:text-slate-200">
                            {dest.durationDays} Days
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-slate-400">Best Season:</span>
                          <span className="font-semibold text-slate-800 dark:text-slate-200">
                            {dest.bestSeason}
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-slate-400">Group Capacity:</span>
                          <span className="font-semibold text-slate-800 dark:text-slate-200">
                            {dest.groupSize}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Footer */}
                    <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                      <div>
                        <div className="text-[10px] text-slate-400 uppercase">From</div>
                        <div className="text-base font-bold text-slate-900 dark:text-white">
                          {formatCurrency(dest.pricePerPerson, currentCurrency)}
                        </div>
                      </div>

                      <button
                        onClick={() => onSelectDestination(dest)}
                        className="px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold shadow-sm transition-all flex items-center gap-1"
                      >
                        <span>View Plan</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Quick side-by-side comparison table */}
            <div className="mt-12 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm overflow-x-auto">
              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4">
                Side-by-Side Expedition Comparison
              </h3>
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400">
                    <th className="pb-3 font-semibold">Expedition</th>
                    <th className="pb-3 font-semibold">Country</th>
                    <th className="pb-3 font-semibold">Duration</th>
                    <th className="pb-3 font-semibold">Best Season</th>
                    <th className="pb-3 font-semibold">Difficulty</th>
                    <th className="pb-3 font-semibold">Price / Person</th>
                    <th className="pb-3 font-semibold text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {savedDestinations.map((d) => (
                    <tr key={d.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                      <td className="py-3.5 font-bold text-slate-900 dark:text-white max-w-[180px] truncate">
                        {d.name}
                      </td>
                      <td className="py-3.5 text-teal-600 dark:text-teal-400 font-semibold">
                        {d.country}
                      </td>
                      <td className="py-3.5 text-slate-600 dark:text-slate-300">
                        {d.durationDays} Days
                      </td>
                      <td className="py-3.5 text-slate-600 dark:text-slate-300 max-w-[150px] truncate">
                        {d.bestSeason}
                      </td>
                      <td className="py-3.5 text-slate-600 dark:text-slate-300">
                        {d.difficulty}
                      </td>
                      <td className="py-3.5 font-bold text-slate-900 dark:text-white">
                        {formatCurrency(d.pricePerPerson, currentCurrency)}
                      </td>
                      <td className="py-3.5 text-right">
                        <button
                          onClick={() => onSelectDestination(d)}
                          className="text-teal-600 dark:text-teal-400 hover:underline font-bold"
                        >
                          View Itinerary
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
