import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Calendar,
  Clock,
  Users,
  MapPin,
  CheckCircle2,
  Sparkles,
  ChevronRight,
  ShieldCheck,
  CreditCard,
  CloudSun,
} from 'lucide-react';
import { Destination, SupportedLanguage, SupportedCurrency } from '../types';
import { translations } from '../i18n/translations';
import { formatCurrency } from '../utils/formatters';
import { createBooking } from '../services/api';

interface DestinationModalProps {
  destination: Destination | null;
  isOpen: boolean;
  onClose: () => void;
  currentLang: SupportedLanguage;
  currentCurrency: SupportedCurrency;
  initialGuests?: number;
  initialTier?: string;
}

export const DestinationModal: React.FC<DestinationModalProps> = ({
  destination,
  isOpen,
  onClose,
  currentLang,
  currentCurrency,
  initialGuests = 2,
  initialTier = 'STANDARD',
}) => {
  if (!destination) return null;

  const t = translations[currentLang];

  const [activeTab, setActiveTab] = useState<'itinerary' | 'booking'>('itinerary');
  const [selectedDay, setSelectedDay] = useState<number>(1);
  const [activePhoto, setActivePhoto] = useState<string>(destination.heroImage);
  const [guestsCount, setGuestsCount] = useState<number>(initialGuests);
  const [fullName, setFullName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [startDate, setStartDate] = useState<string>('');
  const [specialNotes, setSpecialNotes] = useState<string>('');
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  React.useEffect(() => {
    if (destination) {
      setActivePhoto(destination.heroImage);
    }
  }, [destination]);

  const handleSubmitBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email) return;
    try {
      await createBooking({
        destinationId: destination.id,
        destinationName: destination.name,
        customerName: fullName,
        customerEmail: email,
        travelDate: startDate || new Date(Date.now() + 86400000 * 30).toISOString().split('T')[0],
        guestsCount,
        tier: (initialTier as any) || 'STANDARD',
        totalPrice,
        currency: currentCurrency,
        specialRequests: specialNotes,
      });
    } catch (err) {
      console.warn('Booking api error, continuing locally:', err);
    }
    setIsSubmitted(true);
  };

  const handleResetModal = () => {
    setIsSubmitted(false);
    setActiveTab('itinerary');
    onClose();
  };

  const totalPrice = destination.pricePerPerson * guestsCount;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleResetModal}
            className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            id="destination-detail-modal"
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            transition={{ type: 'spring', damping: 28, stiffness: 350 }}
            className="relative w-full max-w-4xl max-h-[90vh] bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200/80 dark:border-slate-800 overflow-hidden flex flex-col z-10 my-auto"
          >
            {/* Header with image banner */}
            <div className="relative h-56 sm:h-72 shrink-0 overflow-hidden group">
              <img
                src={activePhoto || destination.heroImage}
                alt={`${destination.name} - ${destination.country}`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent" />

              {/* Close Button */}
              <button
                id="modal-close-btn"
                onClick={handleResetModal}
                className="absolute top-4 right-4 p-2 rounded-full bg-black/50 text-white hover:bg-black/70 backdrop-blur-md transition-colors z-10"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Photo gallery preview thumbnails if gallery exists */}
              {destination.gallery && destination.gallery.length > 0 && (
                <div className="absolute top-4 left-4 flex items-center gap-1.5 z-10 bg-slate-950/60 p-1.5 rounded-xl backdrop-blur-md border border-white/15">
                  <button
                    type="button"
                    onClick={() => setActivePhoto(destination.heroImage)}
                    className={`h-9 w-12 rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                      activePhoto === destination.heroImage
                        ? 'border-teal-400 scale-105 shadow-md ring-2 ring-teal-400/50'
                        : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                    title="Main photo"
                  >
                    <img
                      src={destination.heroImage}
                      alt="Main"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </button>
                  {destination.gallery.map((imgUrl, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActivePhoto(imgUrl)}
                      className={`h-9 w-12 rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                        activePhoto === imgUrl
                          ? 'border-teal-400 scale-105 shadow-md ring-2 ring-teal-400/50'
                          : 'border-transparent opacity-70 hover:opacity-100'
                      }`}
                      title={`Photo ${idx + 1}`}
                    >
                      <img
                        src={imgUrl}
                        alt={`Thumbnail ${idx + 1}`}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}

              {/* Destination Title in banner */}
              <div className="absolute bottom-4 left-6 right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                <div>
                  <span className="px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider bg-teal-500 text-white">
                    {destination.country}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1.5">
                    {destination.name}
                  </h2>
                </div>

                <div className="text-white sm:text-right">
                  <div className="text-xs text-slate-300">
                    {t.destinations.fromPrice}
                  </div>
                  <div className="text-2xl font-black text-teal-300">
                    {formatCurrency(destination.pricePerPerson, currentCurrency)}{' '}
                    <span className="text-xs text-slate-300 font-normal">
                      / {t.destinations.perPerson}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Meta Ribbon */}
            <div className="px-6 py-3 bg-slate-100 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4 text-xs font-medium text-slate-700 dark:text-slate-300">
              <div className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                <span>
                  {destination.durationDays} {t.destinations.days}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <Users className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                <span>{destination.groupSize}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                <span>{destination.bestSeason}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CloudSun className="w-4 h-4 text-amber-500" />
                <span>{destination.weatherTemp}</span>
              </div>
            </div>

            {/* Modal Navigation Tabs */}
            <div className="px-6 pt-3 border-b border-slate-200 dark:border-slate-800 flex items-center gap-6">
              <button
                id="modal-tab-itinerary"
                onClick={() => setActiveTab('itinerary')}
                className={`pb-3 text-xs sm:text-sm font-bold border-b-2 transition-colors ${
                  activeTab === 'itinerary'
                    ? 'border-teal-600 text-teal-600 dark:text-teal-400 dark:border-teal-400'
                    : 'border-transparent text-slate-500 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {t.modal.itinerary}
              </button>
              <button
                id="modal-tab-booking"
                onClick={() => setActiveTab('booking')}
                className={`pb-3 text-xs sm:text-sm font-bold border-b-2 transition-colors flex items-center gap-1.5 ${
                  activeTab === 'booking'
                    ? 'border-teal-600 text-teal-600 dark:text-teal-400 dark:border-teal-400'
                    : 'border-transparent text-slate-500 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{t.modal.requestBooking}</span>
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto flex-1">
              {activeTab === 'itinerary' ? (
                <div className="space-y-6">
                  {/* Overview */}
                  <div>
                    <h4 className="text-xs uppercase font-bold text-slate-400 tracking-wider mb-2">
                      {t.modal.overview}
                    </h4>
                    <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                      {destination.overview}
                    </p>
                  </div>

                  {/* Highlights Grid */}
                  <div>
                    <h4 className="text-xs uppercase font-bold text-slate-400 tracking-wider mb-3">
                      {t.modal.highlights}
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {destination.highlights.map((h, i) => (
                        <div
                          key={i}
                          className="flex items-start gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 text-xs text-slate-700 dark:text-slate-300"
                        >
                          <CheckCircle2 className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Day by Day schedule */}
                  <div>
                    <h4 className="text-xs uppercase font-bold text-slate-400 tracking-wider mb-3">
                      {t.modal.itinerary}
                    </h4>
                    <div className="space-y-3">
                      {destination.itinerary.map((dayItem) => (
                        <div
                          key={dayItem.day}
                          className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40"
                        >
                          <div className="flex items-center gap-2 mb-1.5">
                            <span className="px-2 py-0.5 rounded-md bg-teal-600 text-white text-[10px] font-bold">
                              {t.modal.day} {dayItem.day}
                            </span>
                            <span className="text-sm font-bold text-slate-900 dark:text-white">
                              {dayItem.title}
                            </span>
                          </div>
                          <p className="text-xs text-slate-600 dark:text-slate-400 mb-2 leading-relaxed">
                            {dayItem.description}
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {dayItem.activities.map((act, aIdx) => (
                              <span
                                key={aIdx}
                                className="px-2 py-0.5 rounded-md bg-white dark:bg-slate-700/80 border border-slate-200 dark:border-slate-600 text-[11px] text-slate-600 dark:text-slate-300"
                              >
                                {act}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Included Items */}
                  <div>
                    <h4 className="text-xs uppercase font-bold text-slate-400 tracking-wider mb-3">
                      {t.modal.included}
                    </h4>
                    <div className="space-y-2">
                      {t.modal.includedItems.map((item, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400 shrink-0" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                /* Booking Form Tab */
                <div>
                  {isSubmitted ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="py-12 text-center max-w-md mx-auto"
                    >
                      <div className="w-16 h-16 rounded-full bg-teal-500/20 text-teal-600 dark:text-teal-400 flex items-center justify-center mx-auto mb-4">
                        <CheckCircle2 className="w-8 h-8" />
                      </div>
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                        {t.modal.bookingSuccess}
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                        {t.modal.bookingSuccessMessage}
                      </p>
                      <button
                        onClick={handleResetModal}
                        className="px-6 py-2.5 rounded-xl bg-teal-600 text-white text-xs font-semibold hover:bg-teal-700 transition-colors"
                      >
                        {t.modal.close}
                      </button>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmitBooking} className="space-y-4">
                      {/* Price summary pill */}
                      <div className="p-4 rounded-xl bg-teal-50 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-800 flex items-center justify-between">
                        <div>
                          <div className="text-xs font-bold text-teal-900 dark:text-teal-200">
                            {destination.name}
                          </div>
                          <div className="text-[11px] text-teal-700 dark:text-teal-400">
                            {guestsCount} {t.search.travelersLabel} • {destination.durationDays} {t.destinations.days}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-extrabold text-teal-900 dark:text-teal-100">
                            {formatCurrency(totalPrice, currentCurrency)}
                          </div>
                          <div className="text-[10px] text-teal-600 dark:text-teal-400">
                            No deposit required now
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                            {t.modal.fullName} *
                          </label>
                          <input
                            type="text"
                            required
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            placeholder="Alexandra Chen"
                            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-900 dark:text-white focus:ring-2 focus:ring-teal-500 focus:outline-none"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                            {t.modal.emailAddress} *
                          </label>
                          <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="alexandra@voyage.com"
                            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-900 dark:text-white focus:ring-2 focus:ring-teal-500 focus:outline-none"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                            {t.modal.travelDates}
                          </label>
                          <input
                            type="date"
                            value={startDate}
                            onChange={(e) => setStartDate(e.target.value)}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-900 dark:text-white focus:ring-2 focus:ring-teal-500 focus:outline-none"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                            {t.modal.guestsCount}
                          </label>
                          <select
                            value={guestsCount}
                            onChange={(e) => setGuestsCount(Number(e.target.value))}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-900 dark:text-white focus:ring-2 focus:ring-teal-500 focus:outline-none"
                          >
                            {[1, 2, 3, 4, 5, 6, 8].map((n) => (
                              <option key={n} value={n}>
                                {n} {n === 1 ? 'Guest' : 'Guests'}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                          {t.modal.specialNotes}
                        </label>
                        <textarea
                          rows={3}
                          value={specialNotes}
                          onChange={(e) => setSpecialNotes(e.target.value)}
                          placeholder="e.g., Celebrating our 10th anniversary, vegetarian dietary preference..."
                          className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-900 dark:text-white focus:ring-2 focus:ring-teal-500 focus:outline-none"
                        />
                      </div>

                      <button
                        type="submit"
                        id="submit-booking-inquiry-btn"
                        className="w-full py-3.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs shadow-md shadow-teal-600/25 transition-all flex items-center justify-center gap-2"
                      >
                        <Sparkles className="w-4 h-4" />
                        <span>{t.modal.submitBooking}</span>
                      </button>
                    </form>
                  )}
                </div>
              )}
            </div>

            {/* Footer Buttons */}
            {activeTab === 'itinerary' && (
              <div className="p-4 bg-slate-50 dark:bg-slate-800/80 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <button
                  id="modal-close-footer-btn"
                  onClick={handleResetModal}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
                >
                  {t.modal.close}
                </button>

                <button
                  id="modal-reserve-btn"
                  onClick={() => setActiveTab('booking')}
                  className="px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold shadow-md flex items-center gap-2"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{t.modal.bookThis}</span>
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
