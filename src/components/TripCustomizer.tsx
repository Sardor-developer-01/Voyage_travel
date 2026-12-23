import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Sliders,
  CheckCircle2,
  Sparkles,
  Building,
  Crown,
  Leaf,
  Car,
  Compass,
  DollarSign,
  ArrowRight,
  ShieldAlert,
} from 'lucide-react';
import { Destination, SupportedLanguage, SupportedCurrency } from '../types';
import { translations } from '../i18n/translations';
import { formatCurrency } from '../utils/formatters';

interface TripCustomizerProps {
  destinations: Destination[];
  currentLang: SupportedLanguage;
  currentCurrency: SupportedCurrency;
  onOpenBookingWithDetails: (destId: string, guests: number, tier: string) => void;
}

export const TripCustomizer: React.FC<TripCustomizerProps> = ({
  destinations,
  currentLang,
  currentCurrency,
  onOpenBookingWithDetails,
}) => {
  const t = translations[currentLang];

  const [selectedDestId, setSelectedDestId] = useState<string>(destinations[0]?.id || '');
  const [selectedTier, setSelectedTier] = useState<'comfort' | 'standard' | 'luxury'>('standard');
  const [travelersCount, setTravelersCount] = useState<number>(2);

  // Addons
  const [addonGuide, setAddonGuide] = useState<boolean>(true);
  const [addonTransport, setAddonTransport] = useState<boolean>(true);
  const [addonWellness, setAddonWellness] = useState<boolean>(false);
  const [addonCarbon, setAddonCarbon] = useState<boolean>(true);

  const currentDest = destinations.find((d) => d.id === selectedDestId) || destinations[0];

  // Price calculations in USD
  const basePricePerPerson = currentDest ? currentDest.pricePerPerson : 1400;

  const tierMultiplier = {
    comfort: 0.85,
    standard: 1.0,
    luxury: 1.45,
  }[selectedTier];

  const addonsTotalPerPerson =
    (addonGuide ? 350 : 0) +
    (addonTransport ? 280 : 0) +
    (addonWellness ? 220 : 0) +
    (addonCarbon ? 65 : 0);

  const pricePerPerson = Math.round(basePricePerPerson * tierMultiplier + addonsTotalPerPerson);
  const totalInvestment = pricePerPerson * travelersCount;

  return (
    <section id="trip-customizer-section" className="py-20 bg-white dark:bg-slate-900 border-t border-slate-200/80 dark:border-slate-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 dark:bg-teal-950/50 border border-teal-200 dark:border-teal-800 text-teal-700 dark:text-teal-300 text-xs font-semibold mb-3">
            <Sliders className="w-3.5 h-3.5" />
            <span>{t.customizer.tag}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {t.customizer.title}
          </h2>
          <p className="mt-2 text-slate-600 dark:text-slate-400 text-sm sm:text-base">
            {t.customizer.subtitle}
          </p>
        </div>

        {/* Interactive Customizer Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Controls Form (Left Column: 7 cols) */}
          <div className="lg:col-span-7 space-y-8">
            {/* Step 1: Choose Destination */}
            <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-4 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-teal-600 text-white text-xs flex items-center justify-center">
                  1
                </span>
                <span>{t.customizer.chooseDest}</span>
              </h3>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {destinations.slice(0, 6).map((dest) => {
                  const isSelected = selectedDestId === dest.id;
                  return (
                    <button
                      key={dest.id}
                      id={`customizer-dest-${dest.id}`}
                      onClick={() => setSelectedDestId(dest.id)}
                      className={`p-3 rounded-xl text-left text-xs transition-all border ${
                        isSelected
                          ? 'bg-teal-50 dark:bg-teal-950/40 border-teal-600 dark:border-teal-400 text-teal-900 dark:text-teal-200 shadow-sm'
                          : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-slate-300'
                      }`}
                    >
                      <div className="font-bold truncate">{dest.name}</div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                        {dest.durationDays} {t.destinations.days}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Accommodation Tier */}
            <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-4 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-teal-600 text-white text-xs flex items-center justify-center">
                  2
                </span>
                <span>{t.customizer.chooseTier}</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {/* Comfort */}
                <button
                  id="tier-comfort-btn"
                  onClick={() => setSelectedTier('comfort')}
                  className={`p-4 rounded-xl text-left transition-all border ${
                    selectedTier === 'comfort'
                      ? 'bg-teal-50 dark:bg-teal-950/40 border-teal-600 dark:border-teal-400 shadow-sm'
                      : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  <Building className="w-5 h-5 text-teal-600 dark:text-teal-400 mb-2" />
                  <div className="text-xs font-bold text-slate-900 dark:text-white">
                    {t.customizer.tierComfort}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                    {t.customizer.tierComfortDesc}
                  </div>
                </button>

                {/* Standard Heritage */}
                <button
                  id="tier-standard-btn"
                  onClick={() => setSelectedTier('standard')}
                  className={`p-4 rounded-xl text-left transition-all border ${
                    selectedTier === 'standard'
                      ? 'bg-teal-50 dark:bg-teal-950/40 border-teal-600 dark:border-teal-400 shadow-sm'
                      : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  <Sparkles className="w-5 h-5 text-teal-600 dark:text-teal-400 mb-2" />
                  <div className="text-xs font-bold text-slate-900 dark:text-white">
                    {t.customizer.tierStandard}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                    {t.customizer.tierStandardDesc}
                  </div>
                </button>

                {/* Luxury Villa */}
                <button
                  id="tier-luxury-btn"
                  onClick={() => setSelectedTier('luxury')}
                  className={`p-4 rounded-xl text-left transition-all border ${
                    selectedTier === 'luxury'
                      ? 'bg-teal-50 dark:bg-teal-950/40 border-teal-600 dark:border-teal-400 shadow-sm'
                      : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  <Crown className="w-5 h-5 text-amber-500 mb-2" />
                  <div className="text-xs font-bold text-slate-900 dark:text-white">
                    {t.customizer.tierLuxury}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                    {t.customizer.tierLuxuryDesc}
                  </div>
                </button>
              </div>
            </div>

            {/* Step 3: Signature Enhancements */}
            <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-4 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-teal-600 text-white text-xs flex items-center justify-center">
                  3
                </span>
                <span>{t.customizer.chooseAddons}</span>
              </h3>

              <div className="space-y-3">
                {/* Addon 1 */}
                <label className="flex items-center justify-between p-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 cursor-pointer">
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      id="addon-guide"
                      checked={addonGuide}
                      onChange={(e) => setAddonGuide(e.target.checked)}
                      className="w-4 h-4 rounded text-teal-600 focus:ring-teal-500"
                    />
                    <span className="text-xs font-medium text-slate-800 dark:text-slate-200">
                      {t.customizer.addonGuide}
                    </span>
                  </div>
                  <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                    +{formatCurrency(350, currentCurrency)}
                  </span>
                </label>

                {/* Addon 2 */}
                <label className="flex items-center justify-between p-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 cursor-pointer">
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      id="addon-transport"
                      checked={addonTransport}
                      onChange={(e) => setAddonTransport(e.target.checked)}
                      className="w-4 h-4 rounded text-teal-600 focus:ring-teal-500"
                    />
                    <span className="text-xs font-medium text-slate-800 dark:text-slate-200">
                      {t.customizer.addonTransport}
                    </span>
                  </div>
                  <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                    +{formatCurrency(280, currentCurrency)}
                  </span>
                </label>

                {/* Addon 3 */}
                <label className="flex items-center justify-between p-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 cursor-pointer">
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      id="addon-wellness"
                      checked={addonWellness}
                      onChange={(e) => setAddonWellness(e.target.checked)}
                      className="w-4 h-4 rounded text-teal-600 focus:ring-teal-500"
                    />
                    <span className="text-xs font-medium text-slate-800 dark:text-slate-200">
                      {t.customizer.addonWellness}
                    </span>
                  </div>
                  <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                    +{formatCurrency(220, currentCurrency)}
                  </span>
                </label>

                {/* Addon 4 */}
                <label className="flex items-center justify-between p-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 cursor-pointer">
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      id="addon-carbon"
                      checked={addonCarbon}
                      onChange={(e) => setAddonCarbon(e.target.checked)}
                      className="w-4 h-4 rounded text-teal-600 focus:ring-teal-500"
                    />
                    <span className="text-xs font-medium text-slate-800 dark:text-slate-200">
                      {t.customizer.addonCarbon}
                    </span>
                  </div>
                  <span className="text-xs font-semibold text-teal-600 dark:text-teal-400">
                    +{formatCurrency(65, currentCurrency)}
                  </span>
                </label>
              </div>
            </div>
          </div>

          {/* Real-time Summary Card (Right Column: 5 cols) */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 text-white p-6 sm:p-8 shadow-2xl border border-slate-800">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-6">
                <div>
                  <h4 className="text-xs uppercase tracking-wider text-teal-400 font-semibold">
                    {t.customizer.summaryTitle}
                  </h4>
                  <div className="text-lg font-bold text-white mt-0.5">
                    {currentDest?.name}
                  </div>
                </div>
                <div className="text-right">
                  <span className="px-2.5 py-1 rounded-full bg-teal-500/20 text-teal-300 border border-teal-500/30 text-[11px] font-semibold">
                    {currentDest?.durationDays} {t.destinations.days}
                  </span>
                </div>
              </div>

              {/* Travelers Counter Controller */}
              <div className="mb-6 bg-slate-800/80 p-3 rounded-xl flex items-center justify-between">
                <span className="text-xs text-slate-300 font-medium">
                  {t.search.travelersLabel}:
                </span>
                <div className="flex items-center gap-2">
                  {[1, 2, 4, 6].map((num) => (
                    <button
                      key={num}
                      id={`travelers-btn-${num}`}
                      onClick={() => setTravelersCount(num)}
                      className={`w-7 h-7 rounded-lg text-xs font-bold transition-all ${
                        travelersCount === num
                          ? 'bg-teal-500 text-white shadow-sm'
                          : 'bg-slate-700/80 text-slate-300 hover:bg-slate-600'
                      }`}
                    >
                      {num}
                    </button>
                  ))}
                </div>
              </div>

              {/* Line Items */}
              <div className="space-y-3 text-xs text-slate-300 mb-6">
                <div className="flex justify-between">
                  <span>{t.customizer.basePrice}</span>
                  <span className="font-semibold text-white">
                    {formatCurrency(basePricePerPerson, currentCurrency)}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span>{t.customizer.tierSupplement} ({selectedTier})</span>
                  <span className="font-semibold text-white">
                    {tierMultiplier === 1
                      ? 'Included'
                      : tierMultiplier > 1
                      ? `+${Math.round((tierMultiplier - 1) * 100)}%`
                      : `-${Math.round((1 - tierMultiplier) * 100)}%`}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span>{t.customizer.addonsSupplement}</span>
                  <span className="font-semibold text-white">
                    +{formatCurrency(addonsTotalPerPerson, currentCurrency)} / person
                  </span>
                </div>
              </div>

              {/* Total Investment Highlight */}
              <div className="pt-6 border-t border-slate-800 mb-8">
                <div className="text-xs text-slate-400 mb-1">
                  {t.customizer.totalEstimated}
                </div>
                <div className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                  {formatCurrency(totalInvestment, currentCurrency)}
                </div>
                <div className="text-[11px] text-teal-400 mt-1">
                  {t.customizer.perTravelerBreakdown.replace('{count}', travelersCount.toString())} (
                  {formatCurrency(pricePerPerson, currentCurrency)} / person)
                </div>
              </div>

              {/* Action Button */}
              <button
                id="customizer-request-btn"
                onClick={() =>
                  onOpenBookingWithDetails(
                    selectedDestId,
                    travelersCount,
                    selectedTier.toUpperCase()
                  )
                }
                className="w-full py-4 rounded-xl bg-teal-500 hover:bg-teal-600 text-white font-bold text-sm shadow-lg shadow-teal-500/25 flex items-center justify-center gap-2 transition-all transform active:scale-95"
              >
                <span>{t.customizer.bookQuoteBtn}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
