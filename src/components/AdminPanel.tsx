import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  LayoutDashboard,
  Compass,
  CalendarCheck2,
  Mail,
  Users,
  Plus,
  Trash2,
  Edit,
  CheckCircle,
  Clock,
  XCircle,
  LogOut,
  ExternalLink,
  ShieldCheck,
  Search,
  Sparkles,
  Lock,
  RefreshCw,
  Copy,
  Check,
  Eye,
  DollarSign,
  AlertCircle,
  Tag,
  MapPin,
  Flame,
  Globe,
} from 'lucide-react';
import {
  Destination,
  BookingRecord,
  ContactInquiry,
  SubscriberRecord,
  DashboardStats,
  BookingStatus,
  DestinationCategory,
  DestinationRegion,
  SupportedLanguage,
} from '../types';
import {
  adminLogin,
  fetchDashboardStats,
  fetchBookings,
  updateBookingStatus,
  deleteBooking,
  fetchInquiries,
  updateInquiryStatus,
  deleteInquiry,
  fetchSubscribers,
  createDestination,
  updateDestination,
  deleteDestination,
  adminResetDatabase,
} from '../services/api';
import { BrandLogo } from './BrandLogo';
import {
  AdminLanguage,
  ADMIN_LANGUAGES,
  adminTranslations,
} from '../i18n/adminTranslations';

interface AdminPanelProps {
  destinations: Destination[];
  onRefreshDestinations: () => Promise<void>;
  onNavigateHome: () => void;
  currentLang: SupportedLanguage;
  onSelectLang: (lang: SupportedLanguage) => void;
}

type AdminTab = 'overview' | 'destinations' | 'bookings' | 'inquiries' | 'subscribers';

export const AdminPanel: React.FC<AdminPanelProps> = ({
  destinations,
  onRefreshDestinations,
  onNavigateHome,
  currentLang,
  onSelectLang,
}) => {
  // Derive active admin language from the global currentLang
  const activeAdminLang: AdminLanguage =
    currentLang === 'uz' || currentLang === 'ru' ? currentLang : 'en';

  const handleSelectAdminLang = (lang: AdminLanguage) => {
    onSelectLang(lang as SupportedLanguage);
    localStorage.setItem('voyage_lang', lang);
    localStorage.setItem('voyage_admin_lang', lang);
  };

  const t = adminTranslations[activeAdminLang];

  // Auth state
  const [authToken, setAuthToken] = useState<string | null>(() => {
    return localStorage.getItem('voyage_admin_token') || null;
  });
  const [adminUser, setAdminUser] = useState<{ name: string; email: string; role: string } | null>(() => {
    const saved = localStorage.getItem('voyage_admin_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [passwordInput, setPasswordInput] = useState('');
  const [loginError, setLoginError] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Tab State
  const [currentTab, setCurrentTab] = useState<AdminTab>('overview');

  // Data States
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [bookings, setBookings] = useState<BookingRecord[]>([]);
  const [inquiries, setInquiries] = useState<ContactInquiry[]>([]);
  const [subscribers, setSubscribers] = useState<SubscriberRecord[]>([]);
  const [isLoadingData, setIsLoadingData] = useState(false);
  const [actionSuccess, setActionSuccess] = useState<string | null>(null);

  // Filter States
  const [bookingFilter, setBookingFilter] = useState<string>('all');
  const [destSearch, setDestSearch] = useState('');
  const [destCategoryFilter, setDestCategoryFilter] = useState<string>('all');

  // Destination Modal (Add/Edit)
  const [isDestModalOpen, setIsDestModalOpen] = useState(false);
  const [editingDest, setEditingDest] = useState<Destination | null>(null);
  const [destForm, setDestForm] = useState<Partial<Destination>>({
    name: '',
    country: '',
    region: 'Europe',
    category: 'adventure',
    pricePerPerson: 1400,
    durationDays: 7,
    heroImage: '',
    tagline: '',
    overview: '',
    highlights: [],
    weatherTemp: '22°C / 72°F',
    weatherCondition: 'Sunny & Crisp',
    bestSeason: 'Spring & Autumn',
    groupSize: 'Max 8 travelers',
    difficulty: 'Moderate',
    featured: true,
  });
  const [highlightsInput, setHighlightsInput] = useState('');
  const [destFormError, setDestFormError] = useState('');
  const [isSavingDest, setIsSavingDest] = useState(false);

  // Copy state
  const [copiedEmails, setCopiedEmails] = useState(false);

  const showNotification = (msg: string) => {
    setActionSuccess(msg);
    setTimeout(() => setActionSuccess(null), 3500);
  };

  // Login handler
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    setIsLoggingIn(true);
    try {
      const res = await adminLogin(passwordInput);
      setAuthToken(res.token);
      setAdminUser(res.admin);
      localStorage.setItem('voyage_admin_token', res.token);
      localStorage.setItem('voyage_admin_user', JSON.stringify(res.admin));
    } catch (err: any) {
      setLoginError(err.message || 'Invalid password');
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = () => {
    setAuthToken(null);
    setAdminUser(null);
    localStorage.removeItem('voyage_admin_token');
    localStorage.removeItem('voyage_admin_user');
  };

  // Load backend data
  const loadAdminData = async () => {
    if (!authToken) return;
    setIsLoadingData(true);
    try {
      const [statsData, bookingsData, inquiriesData, subscribersData] = await Promise.all([
        fetchDashboardStats(authToken).catch(() => null),
        fetchBookings(authToken).catch(() => []),
        fetchInquiries(authToken).catch(() => []),
        fetchSubscribers(authToken).catch(() => []),
      ]);
      if (statsData) setStats(statsData);
      setBookings(bookingsData);
      setInquiries(inquiriesData);
      setSubscribers(subscribersData);
    } catch (err) {
      console.warn('Error loading admin portal data:', err);
    } finally {
      setIsLoadingData(false);
    }
  };

  useEffect(() => {
    if (authToken) {
      loadAdminData();
    }
  }, [authToken]);

  // Status changers
  const handleUpdateBookingStatus = async (id: string, status: BookingStatus) => {
    if (!authToken) return;
    try {
      await updateBookingStatus(id, status, authToken);
      setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status } : b)));
      showNotification(`${t.toasts.bookingUpdated} (${status.toUpperCase()})`);
      loadAdminData();
    } catch (err: any) {
      alert(err.message || 'Failed to update booking status');
    }
  };

  const handleDeleteBooking = async (id: string) => {
    if (!authToken || !confirm(t.bookings.deleteBooking + '?')) return;
    try {
      await deleteBooking(id, authToken);
      setBookings((prev) => prev.filter((b) => b.id !== id));
      showNotification(t.toasts.bookingDeleted);
      loadAdminData();
    } catch (err: any) {
      alert(err.message || 'Failed to delete booking');
    }
  };

  const handleUpdateInquiry = async (id: string, status: 'new' | 'replied' | 'archived') => {
    if (!authToken) return;
    try {
      await updateInquiryStatus(id, status, authToken);
      setInquiries((prev) => prev.map((inq) => (inq.id === id ? { ...inq, status } : inq)));
      showNotification(t.toasts.inquiryUpdated);
      loadAdminData();
    } catch (err: any) {
      alert(err.message || 'Failed to update inquiry');
    }
  };

  const handleDeleteInquiry = async (id: string) => {
    if (!authToken || !confirm('Delete this inquiry?')) return;
    try {
      await deleteInquiry(id, authToken);
      setInquiries((prev) => prev.filter((i) => i.id !== id));
      showNotification(t.toasts.inquiryDeleted);
      loadAdminData();
    } catch (err: any) {
      alert(err.message || 'Failed to delete inquiry');
    }
  };

  // Destination actions
  const handleOpenAddDest = () => {
    setEditingDest(null);
    setDestForm({
      id: '',
      name: '',
      country: '',
      region: 'Europe',
      category: 'mountain',
      pricePerPerson: 1650,
      durationDays: 8,
      heroImage: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80',
      gallery: [],
      tagline: 'Private alpine sanctuaries, glacier views & bespoke gourmet experiences',
      overview: 'Experience pure untouched wilderness with private guides, exclusive luxury lodges, and immersive cultural heritage.',
      highlights: ['Private dawn access', 'Helicopter scenic transfers', 'Michelin-starred dining experience'],
      weatherTemp: '20°C / 68°F',
      weatherCondition: 'Crisp & Clear Skies',
      bestSeason: 'May - October',
      groupSize: 'Max 6 travelers',
      difficulty: 'Moderate',
      featured: true,
    });
    setHighlightsInput('Private dawn access, Helicopter scenic transfers, Michelin-starred dining experience');
    setDestFormError('');
    setIsDestModalOpen(true);
  };

  const handleOpenEditDest = (dest: Destination) => {
    setEditingDest(dest);
    setDestForm({ ...dest });
    setHighlightsInput((dest.highlights || []).join(', '));
    setDestFormError('');
    setIsDestModalOpen(true);
  };

  const handleSaveDestination = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!authToken) return;
    if (!destForm.name || !destForm.country || !destForm.heroImage) {
      setDestFormError('Please fill in destination name, country, and hero image URL.');
      return;
    }

    setIsSavingDest(true);
    setDestFormError('');
    try {
      const parsedHighlights = highlightsInput
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);

      const payload: Partial<Destination> = {
        ...destForm,
        highlights: parsedHighlights,
        gallery: destForm.heroImage ? [destForm.heroImage] : [],
      };

      if (editingDest) {
        await updateDestination(editingDest.id, payload, authToken);
        showNotification(t.toasts.destSaved);
      } else {
        await createDestination(payload, authToken);
        showNotification(t.toasts.destSaved);
      }

      await onRefreshDestinations();
      await loadAdminData();
      setIsDestModalOpen(false);
    } catch (err: any) {
      setDestFormError(err.message || 'Failed to save destination');
    } finally {
      setIsSavingDest(false);
    }
  };

  const handleDeleteDest = async (dest: Destination) => {
    if (!authToken || !confirm(`${t.destinations.delete} "${dest.name}"?`)) return;
    try {
      await deleteDestination(dest.id, authToken);
      showNotification(`${t.toasts.destDeleted} (${dest.name})`);
      await onRefreshDestinations();
      await loadAdminData();
    } catch (err: any) {
      alert(err.message || 'Failed to delete destination');
    }
  };

  const handleResetDemoData = async () => {
    if (!authToken || !confirm('Reset database to default seed records?')) return;
    try {
      await adminResetDatabase(authToken);
      await onRefreshDestinations();
      await loadAdminData();
      showNotification(t.toasts.dbReset);
    } catch (err: any) {
      alert(err.message || 'Failed to reset database');
    }
  };

  const handleCopySubscribers = () => {
    const emails = subscribers.map((s) => s.email).join(', ');
    navigator.clipboard.writeText(emails);
    setCopiedEmails(true);
    setTimeout(() => setCopiedEmails(false), 2000);
  };

  // Filtered Bookings
  const filteredBookings = bookings.filter((b) => {
    if (bookingFilter === 'all') return true;
    return b.status === bookingFilter;
  });

  // Filtered Destinations for Manager tab
  const filteredDestList = destinations.filter((d) => {
    if (destCategoryFilter !== 'all' && d.category !== destCategoryFilter) return false;
    if (destSearch.trim()) {
      const q = destSearch.toLowerCase();
      return (
        d.name.toLowerCase().includes(q) ||
        d.country.toLowerCase().includes(q) ||
        d.region.toLowerCase().includes(q)
      );
    }
    return true;
  });

  // ----------------------------------------------------
  // 1. UNLOGGED VIEW: LOGIN SCREEN
  // ----------------------------------------------------
  if (!authToken) {
    return (
      <div className="min-h-screen py-12 sm:py-16 px-4 flex items-center justify-center bg-slate-950 text-slate-100">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-md p-8 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-2xl backdrop-blur-xl relative overflow-hidden text-center"
        >
          {/* Ambient Glow */}
          <div className="absolute -top-24 -right-24 w-48 h-48 rounded-full bg-teal-500/20 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-48 h-48 rounded-full bg-amber-500/10 blur-3xl pointer-events-none" />

          {/* Language Switcher Bar on Login Screen */}
          <div className="flex items-center justify-center gap-1 mb-6 p-1 rounded-xl bg-slate-950/90 border border-slate-800/90 inline-flex mx-auto shadow-inner">
            {ADMIN_LANGUAGES.map((lang) => (
              <button
                key={lang.code}
                type="button"
                onClick={() => handleSelectAdminLang(lang.code)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-all ${
                  activeAdminLang === lang.code
                    ? 'bg-teal-600 text-white shadow-sm font-semibold'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
                title={lang.name}
              >
                <span>{lang.flag}</span>
                <span className="text-xs">{lang.nativeName}</span>
              </button>
            ))}
          </div>

          <div className="mb-8">
            <div className="inline-flex mb-4">
              <BrandLogo size="lg" variant="footer" />
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-950/80 border border-teal-800/80 text-teal-400 text-xs font-semibold uppercase tracking-wider mb-2">
              <Lock className="w-3.5 h-3.5" />
              <span>{t.login.portalBadge}</span>
            </div>
            <h1 className="text-2xl font-bold text-white tracking-tight">{t.login.title}</h1>
            <p className="text-xs text-slate-400 mt-1 leading-relaxed">
              {t.login.subtitle}
            </p>
          </div>

          {loginError && (
            <div className="mb-5 p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2 text-left">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
              <span>{loginError}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4 text-left">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5 uppercase tracking-wider">
                {t.login.passwordLabel}
              </label>
              <div className="relative">
                <input
                  type="password"
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  placeholder={t.login.passwordPlaceholder}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-700 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500 transition-all"
                />
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 text-[11px] text-slate-400 flex items-center justify-between">
              <span>{t.login.demoPassword}</span>
              <button
                type="button"
                onClick={() => setPasswordInput('admin123')}
                className="font-mono text-teal-400 hover:text-teal-300 underline font-semibold"
              >
                {t.login.fillButton}
              </button>
            </div>

            <button
              type="submit"
              disabled={isLoggingIn}
              className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white font-semibold text-sm shadow-lg shadow-teal-500/25 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isLoggingIn ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>{t.login.authenticating}</span>
                </>
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4" />
                  <span>{t.login.enterConsole}</span>
                </>
              )}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-slate-800 text-center">
            <button
              onClick={onNavigateHome}
              className="text-xs text-slate-400 hover:text-white inline-flex items-center gap-1.5 transition-colors"
            >
              <span>{t.login.returnHome}</span>
              <ExternalLink className="w-3 h-3" />
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  // ----------------------------------------------------
  // 2. AUTHENTICATED VIEW: ADMIN DASHBOARD
  // ----------------------------------------------------
  return (
    <div className="min-h-screen pb-16 bg-slate-950 text-slate-100 font-sans">
      {/* Toast Notification */}
      <AnimatePresence>
        {actionSuccess && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-6 right-6 z-50 px-4 py-3 rounded-xl bg-teal-500 text-white shadow-xl shadow-teal-900/40 text-xs font-semibold flex items-center gap-2"
          >
            <CheckCircle className="w-4 h-4" />
            <span>{actionSuccess}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Banner & Control Bar */}
      <header className="border-b border-slate-800 bg-slate-900/95 backdrop-blur-md sticky top-0 z-30 shadow-lg shadow-black/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-teal-600/20 border border-teal-500/40 text-teal-400 flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-lg font-bold text-white tracking-tight">{t.header.title}</h1>
                  <span className="px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/30 text-[10px] font-semibold">
                    {t.header.superAdmin}
                  </span>
                </div>
                <p className="text-xs text-slate-400">
                  {t.header.loggedInAs} <span className="text-teal-400 font-medium">{adminUser?.name || 'Expedition Director'}</span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
              {/* Language Switcher Dropdown / Segmented buttons */}
              <div className="flex items-center gap-1 bg-slate-800/90 border border-slate-700/80 rounded-xl p-1 shadow-inner">
                <div className="pl-1.5 pr-1 text-slate-400 text-xs hidden sm:flex items-center gap-1">
                  <Globe className="w-3.5 h-3.5 text-teal-400" />
                </div>
                {ADMIN_LANGUAGES.map((lang) => (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => handleSelectAdminLang(lang.code)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-all ${
                      activeAdminLang === lang.code
                        ? 'bg-teal-600 text-white shadow-sm font-semibold'
                        : 'text-slate-400 hover:text-white hover:bg-slate-700/60'
                    }`}
                    title={lang.name}
                  >
                    <span>{lang.flag}</span>
                    <span className="hidden md:inline">{lang.nativeName}</span>
                    <span className="md:hidden uppercase text-[10px] font-bold">{lang.code}</span>
                  </button>
                ))}
              </div>

              <button
                onClick={handleResetDemoData}
                title={t.header.resetDemo}
                className="px-3 py-1.5 rounded-lg border border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium flex items-center gap-1.5 transition-colors"
              >
                <RefreshCw className="w-3.5 h-3.5 text-amber-400" />
                <span className="hidden sm:inline">{t.header.resetDemo}</span>
              </button>

              <button
                onClick={onNavigateHome}
                className="px-3 py-1.5 rounded-lg border border-teal-600/40 bg-teal-950/40 hover:bg-teal-900/40 text-teal-300 text-xs font-semibold flex items-center gap-1.5 transition-colors"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>{t.header.viewPublicSite}</span>
              </button>

              <button
                onClick={handleLogout}
                className="px-3 py-1.5 rounded-lg border border-slate-700 bg-slate-800 hover:bg-rose-950/40 hover:text-rose-300 hover:border-rose-800 text-slate-400 text-xs font-medium flex items-center gap-1.5 transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>{t.header.signOut}</span>
              </button>
            </div>
          </div>

          {/* Navigation Tabs */}
          <nav className="flex items-center gap-2 mt-4 overflow-x-auto pb-1 scrollbar-none border-t border-slate-800/80 pt-3">
            {[
              { id: 'overview', label: t.tabs.overview, icon: LayoutDashboard },
              { id: 'destinations', label: `${t.tabs.destinations} (${destinations.length})`, icon: Compass },
              { id: 'bookings', label: `${t.tabs.bookings} (${bookings.length})`, icon: CalendarCheck2 },
              { id: 'inquiries', label: `${t.tabs.inquiries} (${inquiries.length})`, icon: Mail },
              { id: 'subscribers', label: `${t.tabs.subscribers} (${subscribers.length})`, icon: Users },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = currentTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setCurrentTab(tab.id as AdminTab)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-2 whitespace-nowrap ${
                    isActive
                      ? 'bg-teal-600 text-white shadow-md shadow-teal-600/30'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Main Tab Views */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* ==================================================== */}
        {/* TAB 1: OVERVIEW */}
        {/* ==================================================== */}
        {currentTab === 'overview' && (
          <div className="space-y-8">
            {/* Metric KPI Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-sm">
                <span className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold block mb-1">
                  {t.overview.kpiActive}
                </span>
                <div className="text-2xl font-black text-white">
                  {stats?.totalDestinations ?? destinations.length}
                </div>
                <span className="text-[10px] text-teal-400 mt-1 inline-flex items-center gap-1">
                  <Compass className="w-3 h-3" /> {t.overview.kpiActiveSub}
                </span>
              </div>

              <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-sm">
                <span className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold block mb-1">
                  {t.overview.kpiBookings}
                </span>
                <div className="text-2xl font-black text-amber-400">
                  {stats?.totalBookings ?? bookings.length}
                </div>
                <span className="text-[10px] text-amber-400/80 mt-1 inline-flex items-center gap-1">
                  <CalendarCheck2 className="w-3 h-3" /> {t.overview.kpiBookingsSub}
                </span>
              </div>

              <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-sm">
                <span className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold block mb-1">
                  {t.overview.kpiPending}
                </span>
                <div className="text-2xl font-black text-rose-400">
                  {stats?.pendingBookings ?? bookings.filter((b) => b.status === 'pending').length}
                </div>
                <span className="text-[10px] text-rose-400/80 mt-1 inline-flex items-center gap-1">
                  <Clock className="w-3 h-3" /> {t.overview.kpiPendingSub}
                </span>
              </div>

              <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-sm">
                <span className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold block mb-1">
                  {t.overview.kpiConfirmed}
                </span>
                <div className="text-2xl font-black text-emerald-400">
                  {stats?.confirmedBookings ?? bookings.filter((b) => b.status === 'confirmed').length}
                </div>
                <span className="text-[10px] text-emerald-400/80 mt-1 inline-flex items-center gap-1">
                  <CheckCircle className="w-3 h-3" /> {t.overview.kpiConfirmedSub}
                </span>
              </div>

              <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-sm">
                <span className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold block mb-1">
                  {t.overview.kpiRevenue}
                </span>
                <div className="text-2xl font-black text-teal-300">
                  ${((stats?.totalRevenue ?? 38480) / 1000).toFixed(1)}k
                </div>
                <span className="text-[10px] text-teal-400/80 mt-1 inline-flex items-center gap-1">
                  <DollarSign className="w-3 h-3" /> {t.overview.kpiRevenueSub}
                </span>
              </div>

              <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-sm">
                <span className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold block mb-1">
                  {t.overview.kpiSubscribers}
                </span>
                <div className="text-2xl font-black text-purple-400">
                  {stats?.totalSubscribers ?? subscribers.length}
                </div>
                <span className="text-[10px] text-purple-400/80 mt-1 inline-flex items-center gap-1">
                  <Mail className="w-3 h-3" /> {t.overview.kpiSubscribersSub}
                </span>
              </div>
            </div>

            {/* Quick Actions & Recent Bookings */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Left 2 Cols: Recent Bookings Table */}
              <div className="lg:col-span-2 p-6 rounded-3xl bg-slate-900/80 border border-slate-800">
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <h2 className="text-base font-bold text-white">{t.overview.recentBookingsTitle}</h2>
                    <p className="text-xs text-slate-400">{t.overview.recentBookingsSub}</p>
                  </div>
                  <button
                    onClick={() => setCurrentTab('bookings')}
                    className="text-xs font-semibold text-teal-400 hover:text-teal-300 flex items-center gap-1"
                  >
                    <span>{t.overview.viewAll}</span>
                    <ExternalLink className="w-3 h-3" />
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-800 text-slate-400">
                        <th className="pb-3 font-semibold">{t.overview.tableClient}</th>
                        <th className="pb-3 font-semibold">{t.overview.tableExpedition}</th>
                        <th className="pb-3 font-semibold">{t.overview.tableDate}</th>
                        <th className="pb-3 font-semibold">{t.overview.tableTier}</th>
                        <th className="pb-3 font-semibold">{t.overview.tablePrice}</th>
                        <th className="pb-3 font-semibold">{t.overview.tableStatus}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60 text-slate-300">
                      {bookings.slice(0, 5).map((b) => (
                        <tr key={b.id} className="hover:bg-slate-800/30 transition-colors">
                          <td className="py-3 font-medium text-white">{b.customerName}</td>
                          <td className="py-3 max-w-[180px] truncate text-slate-300">{b.destinationName}</td>
                          <td className="py-3 text-slate-400">{b.travelDate}</td>
                          <td className="py-3">
                            <span className="px-2 py-0.5 rounded bg-slate-800 text-teal-300 font-mono text-[10px]">
                              {b.tier}
                            </span>
                          </td>
                          <td className="py-3 font-mono font-bold text-white">${b.totalPrice?.toLocaleString()}</td>
                          <td className="py-3">
                            <span
                              className={`px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase ${
                                b.status === 'confirmed'
                                   ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                                  : b.status === 'pending'
                                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                                  : 'bg-slate-800 text-slate-400'
                              }`}
                            >
                              {b.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Right Col: Operations Quick Actions */}
              <div className="space-y-6">
                <div className="p-6 rounded-3xl bg-gradient-to-br from-teal-950/40 to-slate-900 border border-teal-900/40">
                  <h3 className="text-sm font-bold text-white mb-2 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-teal-400" />
                    <span>{t.overview.quickOpsTitle}</span>
                  </h3>
                  <p className="text-xs text-slate-400 mb-4">
                    {t.overview.quickOpsDesc}
                  </p>
                  <div className="flex flex-col gap-2.5">
                    <button
                      onClick={handleOpenAddDest}
                      className="w-full py-2.5 px-4 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-semibold text-xs transition-colors flex items-center justify-center gap-2"
                    >
                      <Plus className="w-4 h-4" />
                      <span>{t.overview.addNewExpedition}</span>
                    </button>

                    <button
                      onClick={() => setCurrentTab('inquiries')}
                      className="w-full py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs transition-colors flex items-center justify-center gap-2"
                    >
                      <Mail className="w-4 h-4 text-amber-400" />
                      <span>{t.overview.reviewInquiries} ({inquiries.filter((i) => i.status === 'new').length})</span>
                    </button>

                    <button
                      onClick={() => setCurrentTab('subscribers')}
                      className="w-full py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs transition-colors flex items-center justify-center gap-2"
                    >
                      <Users className="w-4 h-4 text-purple-400" />
                      <span>{t.overview.exportSubscribers} ({subscribers.length})</span>
                    </button>
                  </div>
                </div>

                {/* System Status */}
                <div className="p-5 rounded-3xl bg-slate-900/60 border border-slate-800 text-xs space-y-2">
                  <div className="flex items-center justify-between text-slate-400">
                    <span>{t.overview.backendStatus}</span>
                    <span className="inline-flex items-center gap-1 text-emerald-400 font-medium">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      {t.overview.apiOnline}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-slate-400">
                    <span>{t.overview.dataPersistence}</span>
                    <span className="text-slate-300 font-mono text-[11px]">data/voyage_db.json</span>
                  </div>
                  <div className="flex items-center justify-between text-slate-400">
                    <span>{t.overview.catalogLoaded}</span>
                    <span className="text-teal-400 font-bold">{destinations.length} {t.tabs.destinations}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ==================================================== */}
        {/* TAB 2: DESTINATIONS MANAGER */}
        {/* ==================================================== */}
        {currentTab === 'destinations' && (
          <div className="space-y-6">
            {/* Top Bar: Search, Category Filter & Add Button */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-slate-900 border border-slate-800">
              <div className="flex items-center gap-3 flex-1 flex-wrap">
                <div className="relative flex-1 min-w-[200px] max-w-md">
                  <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={destSearch}
                    onChange={(e) => setDestSearch(e.target.value)}
                    placeholder={t.destinations.searchPlaceholder}
                    className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-teal-500"
                  />
                </div>

                <select
                  value={destCategoryFilter}
                  onChange={(e) => setDestCategoryFilter(e.target.value)}
                  className="px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300 focus:outline-none focus:border-teal-500"
                >
                  <option value="all">{t.destinations.allCategories}</option>
                  <option value="mountain">{t.destinations.catMountain}</option>
                  <option value="beach">{t.destinations.catBeach}</option>
                  <option value="cultural">{t.destinations.catCultural}</option>
                  <option value="adventure">{t.destinations.catAdventure}</option>
                  <option value="luxury">{t.destinations.catLuxury}</option>
                  <option value="arctic">{t.destinations.catArctic}</option>
                </select>
              </div>

              <button
                onClick={handleOpenAddDest}
                className="px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-xs font-semibold shadow-md shadow-teal-600/30 flex items-center gap-2 whitespace-nowrap"
              >
                <Plus className="w-4 h-4" />
                <span>{t.destinations.addNew}</span>
              </button>
            </div>

            {/* Destinations Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredDestList.map((dest) => (
                <div
                  key={dest.id}
                  className="rounded-2xl bg-slate-900/90 border border-slate-800 overflow-hidden shadow-sm flex flex-col group hover:border-slate-700 transition-all"
                >
                  {/* Image Preview & Badges */}
                  <div className="relative h-44 w-full overflow-hidden bg-slate-950">
                    <img
                      src={dest.heroImage}
                      alt={dest.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-black/30" />

                    <div className="absolute top-3 left-3 flex items-center gap-1.5">
                      <span className="px-2.5 py-1 rounded-md bg-black/60 backdrop-blur-md text-[10px] font-bold uppercase tracking-wider text-teal-400 border border-white/10">
                        {dest.category}
                      </span>
                      {dest.featured && (
                        <span className="px-2 py-1 rounded-md bg-amber-500/80 text-[10px] font-bold uppercase text-slate-950">
                          {t.destinations.featuredBadge}
                        </span>
                      )}
                    </div>

                    <div className="absolute top-3 right-3 px-2 py-1 rounded-md bg-black/60 backdrop-blur-md text-[11px] font-bold text-white border border-white/10">
                      ★ {dest.rating}
                    </div>

                    <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between text-white">
                      <div>
                        <div className="text-[11px] text-teal-300 font-semibold flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          <span>{dest.country} • {dest.region}</span>
                        </div>
                        <h3 className="text-sm font-bold truncate max-w-[220px]">{dest.name}</h3>
                      </div>
                      <div className="text-right">
                        <span className="text-[10px] text-slate-400 block">{t.destinations.fromPrice}</span>
                        <span className="text-sm font-black text-amber-400 font-mono">
                          ${dest.pricePerPerson}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Body Info */}
                  <div className="p-4 flex-1 flex flex-col justify-between space-y-3 text-xs">
                    <p className="text-slate-400 line-clamp-2 leading-relaxed">
                      {dest.tagline || dest.overview}
                    </p>

                    <div className="flex items-center justify-between text-[11px] text-slate-400 border-t border-slate-800/80 pt-2.5">
                      <span>⏱ {dest.durationDays} {t.destinations.days}</span>
                      <span>👥 {dest.groupSize}</span>
                      <span>🌤 {dest.weatherTemp}</span>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2 pt-2 border-t border-slate-800">
                      <button
                        onClick={() => handleOpenEditDest(dest)}
                        className="flex-1 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                      >
                        <Edit className="w-3.5 h-3.5 text-teal-400" />
                        <span>{t.destinations.edit}</span>
                      </button>

                      <button
                        onClick={() => handleDeleteDest(dest)}
                        className="p-2 rounded-lg bg-slate-800 hover:bg-rose-950/40 text-slate-400 hover:text-rose-400 transition-colors"
                        title={t.destinations.delete}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==================================================== */}
        {/* TAB 3: BOOKINGS MANAGER */}
        {/* ==================================================== */}
        {currentTab === 'bookings' && (
          <div className="space-y-6">
            {/* Filter bar */}
            <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-900 border border-slate-800">
              <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
                {[
                  { key: 'all', label: t.bookings.filterAll },
                  { key: 'pending', label: t.bookings.filterPending },
                  { key: 'confirmed', label: t.bookings.filterConfirmed },
                  { key: 'completed', label: t.bookings.filterCompleted },
                  { key: 'cancelled', label: t.bookings.filterCancelled },
                ].map(({ key, label }) => (
                  <button
                    key={key}
                    onClick={() => setBookingFilter(key)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all ${
                      bookingFilter === key
                        ? 'bg-teal-600 text-white'
                        : 'text-slate-400 hover:text-white bg-slate-800'
                    }`}
                  >
                    {label} ({key === 'all' ? bookings.length : bookings.filter((b) => b.status === key).length})
                  </button>
                ))}
              </div>
            </div>

            {/* Bookings Table */}
            <div className="rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-950/60 text-slate-400 border-b border-slate-800">
                    <tr>
                      <th className="py-3.5 px-4 font-semibold">{t.bookings.tableId}</th>
                      <th className="py-3.5 px-4 font-semibold">{t.bookings.tableTraveler}</th>
                      <th className="py-3.5 px-4 font-semibold">{t.bookings.tableDestination}</th>
                      <th className="py-3.5 px-4 font-semibold">{t.bookings.tableDateParty}</th>
                      <th className="py-3.5 px-4 font-semibold">{t.bookings.tableTotal}</th>
                      <th className="py-3.5 px-4 font-semibold">{t.bookings.tableStatus}</th>
                      <th className="py-3.5 px-4 font-semibold text-right">{t.bookings.tableActions}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800 text-slate-300">
                    {filteredBookings.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="py-12 text-center text-slate-500">
                          {t.bookings.noBookings}
                        </td>
                      </tr>
                    ) : (
                      filteredBookings.map((b) => (
                        <tr key={b.id} className="hover:bg-slate-800/30 transition-colors">
                          <td className="py-3.5 px-4 font-mono text-[11px] text-slate-400">{b.id}</td>
                          <td className="py-3.5 px-4">
                            <div className="font-bold text-white">{b.customerName}</div>
                            <div className="text-[11px] text-slate-400">{b.customerEmail}</div>
                            {b.customerPhone && (
                              <div className="text-[10px] text-slate-500">{b.customerPhone}</div>
                            )}
                          </td>
                          <td className="py-3.5 px-4 max-w-[200px]">
                            <div className="font-semibold text-slate-200 truncate">{b.destinationName}</div>
                            <span className="text-[10px] text-teal-400 font-mono">Tier: {b.tier}</span>
                          </td>
                          <td className="py-3.5 px-4">
                            <div>{b.travelDate}</div>
                            <span className="text-[11px] text-slate-400">{b.guestsCount} {t.bookings.guests}</span>
                          </td>
                          <td className="py-3.5 px-4 font-mono font-bold text-white">
                            ${b.totalPrice?.toLocaleString()} {b.currency || 'USD'}
                          </td>
                          <td className="py-3.5 px-4">
                            <select
                              value={b.status}
                              onChange={(e) => handleUpdateBookingStatus(b.id, e.target.value as BookingStatus)}
                              className={`px-2.5 py-1 rounded-md text-[11px] font-bold uppercase cursor-pointer border ${
                                b.status === 'confirmed'
                                  ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                                  : b.status === 'pending'
                                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                                  : b.status === 'completed'
                                  ? 'bg-purple-500/20 text-purple-300 border-purple-500/40'
                                  : 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                              }`}
                            >
                              <option value="pending" className="bg-slate-900 text-amber-300">{t.bookings.statusPending}</option>
                              <option value="confirmed" className="bg-slate-900 text-emerald-300">{t.bookings.statusConfirmed}</option>
                              <option value="completed" className="bg-slate-900 text-purple-300">{t.bookings.statusCompleted}</option>
                              <option value="cancelled" className="bg-slate-900 text-rose-300">{t.bookings.statusCancelled}</option>
                            </select>
                          </td>
                          <td className="py-3.5 px-4 text-right">
                            <button
                              onClick={() => handleDeleteBooking(b.id)}
                              className="p-1.5 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-rose-950/40 transition-colors"
                              title={t.bookings.deleteBooking}
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ==================================================== */}
        {/* TAB 4: INQUIRIES */}
        {/* ==================================================== */}
        {currentTab === 'inquiries' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-sm font-bold text-white">{t.inquiries.title}</h2>
              <span className="text-xs text-slate-400">{inquiries.length} {t.inquiries.totalCount}</span>
            </div>

            {inquiries.length === 0 ? (
              <div className="p-12 text-center text-slate-500 rounded-2xl bg-slate-900 border border-slate-800">
                {t.inquiries.noInquiries}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {inquiries.map((inq) => (
                  <div
                    key={inq.id}
                    className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3 mb-2">
                        <div>
                          <h3 className="font-bold text-white text-sm">{inq.name}</h3>
                          <a
                            href={`mailto:${inq.email}`}
                            className="text-xs text-teal-400 hover:underline"
                          >
                            {inq.email}
                          </a>
                        </div>
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                            inq.status === 'new'
                              ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                              : inq.status === 'replied'
                              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                              : 'bg-slate-800 text-slate-400'
                          }`}
                        >
                          {inq.status === 'new' ? t.inquiries.statusNew : inq.status === 'replied' ? t.inquiries.statusReplied : inq.status}
                        </span>
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed bg-slate-950/60 p-3 rounded-xl border border-slate-800/60">
                        "{inq.message}"
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-slate-800 text-xs text-slate-400">
                      <span>{new Date(inq.createdAt).toLocaleDateString()}</span>
                      <div className="flex items-center gap-2">
                        {inq.status === 'new' && (
                          <button
                            onClick={() => handleUpdateInquiry(inq.id, 'replied')}
                            className="px-2.5 py-1 rounded bg-teal-600 hover:bg-teal-500 text-white font-semibold text-[11px]"
                          >
                            {t.inquiries.markReplied}
                          </button>
                        )}
                        <button
                          onClick={() => handleDeleteInquiry(inq.id)}
                          className="p-1 rounded text-slate-500 hover:text-rose-400"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ==================================================== */}
        {/* TAB 5: SUBSCRIBERS */}
        {/* ==================================================== */}
        {currentTab === 'subscribers' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-900 border border-slate-800">
              <div>
                <h2 className="text-sm font-bold text-white">{t.subscribers.title}</h2>
                <p className="text-xs text-slate-400">{t.subscribers.subtitle}</p>
              </div>
              <button
                onClick={handleCopySubscribers}
                className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold flex items-center gap-2 transition-colors"
              >
                {copiedEmails ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span>{copiedEmails ? t.subscribers.copied : t.subscribers.copyAll}</span>
              </button>
            </div>

            <div className="rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-950/60 text-slate-400 border-b border-slate-800">
                  <tr>
                    <th className="py-3 px-4 font-semibold">{t.subscribers.tableEmail}</th>
                    <th className="py-3 px-4 font-semibold">{t.subscribers.tableSource}</th>
                    <th className="py-3 px-4 font-semibold">{t.subscribers.tableJoined}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 text-slate-300">
                  {subscribers.map((s) => (
                    <tr key={s.id} className="hover:bg-slate-800/30">
                      <td className="py-3 px-4 font-medium text-white">{s.email}</td>
                      <td className="py-3 px-4 text-purple-400 font-mono text-[11px]">{s.source || 'website'}</td>
                      <td className="py-3 px-4 text-slate-400">{new Date(s.createdAt).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>

      {/* ==================================================== */}
      {/* ADD / EDIT DESTINATION MODAL */}
      {/* ==================================================== */}
      <AnimatePresence>
        {isDestModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-3xl my-8 p-6 sm:p-8 rounded-3xl bg-slate-900 border border-slate-700 shadow-2xl text-slate-100 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-6">
                <div>
                  <h2 className="text-xl font-bold text-white">
                    {editingDest ? `${t.modal.editTitle}: ${editingDest.name}` : t.modal.createTitle}
                  </h2>
                  <p className="text-xs text-slate-400">
                    {t.modal.subtitle}
                  </p>
                </div>
                <button
                  onClick={() => setIsDestModalOpen(false)}
                  className="p-2 rounded-xl text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700"
                >
                  ✕
                </button>
              </div>

              {destFormError && (
                <div className="mb-4 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs">
                  {destFormError}
                </div>
              )}

              <form onSubmit={handleSaveDestination} className="space-y-5 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-semibold text-slate-300 mb-1">{t.modal.nameLabel}</label>
                    <input
                      type="text"
                      required
                      value={destForm.name || ''}
                      onChange={(e) => setDestForm({ ...destForm, name: e.target.value })}
                      placeholder="e.g. Patagonia Fjords & Torres Glaciers"
                      className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-teal-500"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-300 mb-1">{t.modal.countryLabel}</label>
                    <input
                      type="text"
                      required
                      value={destForm.country || ''}
                      onChange={(e) => setDestForm({ ...destForm, country: e.target.value })}
                      placeholder="e.g. Chile"
                      className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-teal-500"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-300 mb-1">{t.modal.regionLabel}</label>
                    <select
                      value={destForm.region || 'Europe'}
                      onChange={(e) => setDestForm({ ...destForm, region: e.target.value as DestinationRegion })}
                      className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-teal-500"
                    >
                      <option value="Europe">{t.modal.regionEurope}</option>
                      <option value="Asia">{t.modal.regionAsia}</option>
                      <option value="Africa">{t.modal.regionAfrica}</option>
                      <option value="Americas">{t.modal.regionAmericas}</option>
                      <option value="Oceania">{t.modal.regionOceania}</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-300 mb-1">{t.modal.categoryLabel}</label>
                    <select
                      value={destForm.category || 'adventure'}
                      onChange={(e) => setDestForm({ ...destForm, category: e.target.value as DestinationCategory })}
                      className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-teal-500"
                    >
                      <option value="mountain">{t.destinations.catMountain}</option>
                      <option value="beach">{t.destinations.catBeach}</option>
                      <option value="cultural">{t.destinations.catCultural}</option>
                      <option value="adventure">{t.destinations.catAdventure}</option>
                      <option value="luxury">{t.destinations.catLuxury}</option>
                      <option value="arctic">{t.destinations.catArctic}</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-300 mb-1">{t.modal.priceLabel}</label>
                    <input
                      type="number"
                      required
                      min={100}
                      value={destForm.pricePerPerson || 1400}
                      onChange={(e) => setDestForm({ ...destForm, pricePerPerson: Number(e.target.value) })}
                      className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-teal-500 font-mono"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-300 mb-1">{t.modal.durationLabel}</label>
                    <input
                      type="number"
                      required
                      min={1}
                      max={30}
                      value={destForm.durationDays || 7}
                      onChange={(e) => setDestForm({ ...destForm, durationDays: Number(e.target.value) })}
                      className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-teal-500 font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-slate-300 mb-1">{t.modal.heroImageLabel}</label>
                  <input
                    type="url"
                    required
                    value={destForm.heroImage || ''}
                    onChange={(e) => setDestForm({ ...destForm, heroImage: e.target.value })}
                    placeholder="https://images.unsplash.com/..."
                    className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-teal-500"
                  />
                  {destForm.heroImage && (
                    <div className="mt-2 h-28 w-full rounded-xl overflow-hidden bg-black/40 border border-slate-800">
                      <img
                        src={destForm.heroImage}
                        alt="Preview"
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  )}
                </div>

                <div>
                  <label className="block font-semibold text-slate-300 mb-1">{t.modal.taglineLabel}</label>
                  <input
                    type="text"
                    value={destForm.tagline || ''}
                    onChange={(e) => setDestForm({ ...destForm, tagline: e.target.value })}
                    placeholder="Brief poetic sentence describing the journey..."
                    className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-teal-500"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-300 mb-1">{t.modal.overviewLabel}</label>
                  <textarea
                    rows={3}
                    value={destForm.overview || ''}
                    onChange={(e) => setDestForm({ ...destForm, overview: e.target.value })}
                    placeholder="Narrative description of what travelers will experience..."
                    className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-teal-500 leading-relaxed"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-300 mb-1">
                    {t.modal.highlightsLabel}
                  </label>
                  <input
                    type="text"
                    value={highlightsInput}
                    onChange={(e) => setHighlightsInput(e.target.value)}
                    placeholder="Dawn private access, Helicopter glacier flight, Private sommelier tasting"
                    className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-teal-500"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block font-semibold text-slate-300 mb-1">{t.modal.weatherLabel}</label>
                    <input
                      type="text"
                      value={destForm.weatherTemp || '20°C / 68°F'}
                      onChange={(e) => setDestForm({ ...destForm, weatherTemp: e.target.value })}
                      className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-teal-500"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-300 mb-1">{t.modal.seasonLabel}</label>
                    <input
                      type="text"
                      value={destForm.bestSeason || 'Spring & Autumn'}
                      onChange={(e) => setDestForm({ ...destForm, bestSeason: e.target.value })}
                      className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-teal-500"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-300 mb-1">{t.modal.groupSizeLabel}</label>
                    <input
                      type="text"
                      value={destForm.groupSize || 'Max 8 travelers'}
                      onChange={(e) => setDestForm({ ...destForm, groupSize: e.target.value })}
                      className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-teal-500"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <input
                    type="checkbox"
                    id="featured-checkbox"
                    checked={Boolean(destForm.featured)}
                    onChange={(e) => setDestForm({ ...destForm, featured: e.target.checked })}
                    className="w-4 h-4 rounded text-teal-600 bg-slate-950 border-slate-700"
                  />
                  <label htmlFor="featured-checkbox" className="font-semibold text-slate-300 cursor-pointer">
                    {t.modal.featuredCheckbox}
                  </label>
                </div>

                <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
                  <button
                    type="button"
                    onClick={() => setIsDestModalOpen(false)}
                    className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold"
                  >
                    {t.modal.cancelBtn}
                  </button>
                  <button
                    type="submit"
                    disabled={isSavingDest}
                    className="px-6 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-semibold flex items-center gap-2 shadow-lg shadow-teal-600/30 disabled:opacity-50"
                  >
                    {isSavingDest && <RefreshCw className="w-3.5 h-3.5 animate-spin" />}
                    <span>{editingDest ? t.modal.saveBtn : t.modal.publishBtn}</span>
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
