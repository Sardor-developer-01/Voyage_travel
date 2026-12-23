import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { DestinationGrid } from './components/DestinationGrid';
import { TripCustomizer } from './components/TripCustomizer';
import { ExperiencesSection } from './components/ExperiencesSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { DestinationModal } from './components/DestinationModal';
import { DestinationsPage } from './components/DestinationsPage';
import { StoriesPage } from './components/StoriesPage';
import { AboutPage } from './components/AboutPage';
import { SavedPage } from './components/SavedPage';
import { AdminPanel } from './components/AdminPanel';
import { Footer } from './components/Footer';
import { OfflineIndicator } from './components/OfflineIndicator';
import {
  SupportedLanguage,
  SupportedCurrency,
  ThemeMode,
  DestinationCategory,
  Destination,
  AppPage,
} from './types';
import { DESTINATIONS, REVIEWS } from './data/destinations';
import { SUPPORTED_LANGUAGES } from './i18n/translations';
import { fetchDestinations } from './services/api';

export default function App() {
  // 0. Dynamic Destinations state synced with Backend API (with initial local fallback)
  const [destinations, setDestinations] = useState<Destination[]>(DESTINATIONS);

  const refreshDestinations = async () => {
    try {
      const live = await fetchDestinations();
      if (live && Array.isArray(live) && live.length > 0) {
        setDestinations(live);
      }
    } catch (err) {
      console.warn('Using local catalog fallback for destinations:', err);
    }
  };

  useEffect(() => {
    refreshDestinations();
  }, []);

  // 1. Current Page State with window.location.hash & pathname sync
  const [currentPage, setCurrentPage] = useState<AppPage>(() => {
    const hash = window.location.hash.replace('#', '') as AppPage;
    const pathname = window.location.pathname.replace(/^\/|\/$/g, '');
    if (hash === 'admin' || pathname === 'admin') {
      return 'admin';
    }
    if (['home', 'destinations', 'planner', 'stories', 'about', 'saved'].includes(hash)) {
      return hash;
    }
    if (['home', 'destinations', 'planner', 'stories', 'about', 'saved'].includes(pathname)) {
      return pathname as AppPage;
    }
    return 'home';
  });

  const handleNavigatePage = (page: AppPage) => {
    setCurrentPage(page);
    window.location.hash = page === 'home' ? '' : `#${page}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const handleLocationChange = () => {
      const hash = window.location.hash.replace('#', '') as AppPage;
      const pathname = window.location.pathname.replace(/^\/|\/$/g, '');
      if (hash === 'admin' || pathname === 'admin') {
        setCurrentPage('admin');
      } else if (['home', 'destinations', 'planner', 'stories', 'about', 'saved'].includes(hash)) {
        setCurrentPage(hash);
      } else if (!hash && !pathname) {
        setCurrentPage('home');
      }
    };
    window.addEventListener('hashchange', handleLocationChange);
    window.addEventListener('popstate', handleLocationChange);
    return () => {
      window.removeEventListener('hashchange', handleLocationChange);
      window.removeEventListener('popstate', handleLocationChange);
    };
  }, []);

  // 2. Night Mode State (persisted in localStorage)
  const [theme, setTheme] = useState<ThemeMode>(() => {
    const saved = localStorage.getItem('voyage_theme');
    if (saved === 'dark' || saved === 'light') return saved;
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
    return 'light';
  });

  // Apply .dark class to root <html> tag
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('voyage_theme', theme);
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  // 3. Language State (persisted in localStorage)
  const [currentLang, setCurrentLang] = useState<SupportedLanguage>(() => {
    const saved = localStorage.getItem('voyage_lang') as SupportedLanguage;
    if (['en', 'es', 'fr', 'de', 'ja', 'ar', 'uz', 'ru'].includes(saved)) {
      return saved;
    }
    return 'en';
  });

  // Update HTML lang and text direction (RTL for Arabic, LTR for others)
  useEffect(() => {
    const root = document.documentElement;
    root.lang = currentLang;
    const langMeta = SUPPORTED_LANGUAGES.find((l) => l.code === currentLang);
    root.dir = langMeta?.dir || 'ltr';
    localStorage.setItem('voyage_lang', currentLang);
  }, [currentLang]);

  // 4. Currency State
  const [currentCurrency, setCurrentCurrency] = useState<SupportedCurrency>('USD');

  // 5. Favorites State (persisted in localStorage)
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('voyage_favorites');
      return saved ? JSON.parse(saved) : ['kyoto-zen', 'serengeti-safari', 'norway-fjords'];
    } catch {
      return ['kyoto-zen', 'serengeti-safari'];
    }
  });

  const handleToggleFavorite = (id: string) => {
    setFavorites((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      localStorage.setItem('voyage_favorites', JSON.stringify(next));
      return next;
    });
  };

  // 6. Home Search & Filtering State
  const [searchDestination, setSearchDestination] = useState<string>('');
  const [travelWindow, setTravelWindow] = useState<string>('');
  const [travelersCount, setTravelersCount] = useState<string>('2');
  const [travelStyle, setTravelStyle] = useState<DestinationCategory>('all');
  const [selectedCategory, setSelectedCategory] = useState<DestinationCategory>('all');

  // Filter logic for Home Grid
  const homeFilteredDestinations = destinations.filter((dest) => {
    if (selectedCategory !== 'all' && dest.category !== selectedCategory) {
      return false;
    }
    if (searchDestination.trim()) {
      const q = searchDestination.toLowerCase().trim();
      const matchName = dest.name.toLowerCase().includes(q);
      const matchCountry = dest.country.toLowerCase().includes(q);
      const matchTagline = dest.tagline.toLowerCase().includes(q);
      const matchHighlights = dest.highlights.some((h) => h.toLowerCase().includes(q));
      if (!matchName && !matchCountry && !matchTagline && !matchHighlights) {
        return false;
      }
    }
    return true;
  });

  const hasActiveFilters =
    Boolean(searchDestination.trim()) ||
    selectedCategory !== 'all' ||
    Boolean(travelWindow);

  const handleResetFilters = () => {
    setSearchDestination('');
    setSelectedCategory('all');
    setTravelWindow('');
    setTravelStyle('all');
  };

  // 7. Modal / Detail State
  const [selectedDestination, setSelectedDestination] = useState<Destination | null>(null);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [modalInitialGuests, setModalInitialGuests] = useState<number>(2);
  const [modalInitialTier, setModalInitialTier] = useState<string>('STANDARD');

  const handleOpenDestination = (dest: Destination) => {
    setSelectedDestination(dest);
    setModalInitialGuests(2);
    setModalInitialTier('STANDARD');
    setIsModalOpen(true);
  };

  const handleOpenBookingWithDetails = (destId: string, guests: number, tier: string) => {
    const dest = destinations.find((d) => d.id === destId) || destinations[0] || DESTINATIONS[0];
    setSelectedDestination(dest);
    setModalInitialGuests(guests);
    setModalInitialTier(tier);
    setIsModalOpen(true);
  };

  const handleOpenGenericBooking = () => {
    setSelectedDestination(destinations[0] || DESTINATIONS[0]);
    setModalInitialGuests(2);
    setModalInitialTier('STANDARD');
    setIsModalOpen(true);
  };

  // Scroll Navigation Helper for Home page sections
  const handleScrollToSection = (sectionId: string) => {
    if (currentPage !== 'home') {
      setCurrentPage('home');
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleExecuteSearch = () => {
    if (currentPage !== 'home') {
      handleNavigatePage('destinations');
    } else {
      const el = document.getElementById('destinations-section');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0b1120] text-slate-900 dark:text-slate-100 font-sans transition-colors duration-300 antialiased selection:bg-teal-500 selection:text-white flex flex-col justify-between">
      {/* Sticky Top Navigation with Theme, Language, and Multi-page navigation (Excluded from Admin Console) */}
      {currentPage !== 'admin' && (
        <Navbar
          currentPage={currentPage}
          onNavigatePage={handleNavigatePage}
          currentLang={currentLang}
          onSelectLang={setCurrentLang}
          theme={theme}
          onToggleTheme={handleToggleTheme}
          currentCurrency={currentCurrency}
          onSelectCurrency={setCurrentCurrency}
          onOpenBooking={handleOpenGenericBooking}
          favoritesCount={favorites.length}
        />
      )}

      {/* Main Page Router View with smooth transition */}
      <main className="flex-1">
        <AnimatePresence mode="wait">
          {/* 1. HOME VIEW */}
          {currentPage === 'home' && (
            <motion.div
              key="page-home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              {/* Hero Banner with search bar */}
              <Hero
                currentLang={currentLang}
                searchDestination={searchDestination}
                setSearchDestination={setSearchDestination}
                travelWindow={travelWindow}
                setTravelWindow={setTravelWindow}
                travelersCount={travelersCount}
                setTravelersCount={setTravelersCount}
                travelStyle={travelStyle}
                setTravelStyle={setTravelStyle}
                onExecuteSearch={handleExecuteSearch}
                onExploreClick={() => handleScrollToSection('destinations-section')}
                onCustomizerClick={() => handleScrollToSection('trip-customizer-section')}
              />

              {/* Curated Expeditions Grid */}
              <DestinationGrid
                destinations={homeFilteredDestinations}
                selectedCategory={selectedCategory}
                onSelectCategory={setSelectedCategory}
                currentLang={currentLang}
                currentCurrency={currentCurrency}
                onSelectDestination={handleOpenDestination}
                favorites={favorites}
                onToggleFavorite={handleToggleFavorite}
                onResetFilters={handleResetFilters}
                hasActiveFilters={hasActiveFilters}
                onViewAllCountries={() => handleNavigatePage('destinations')}
              />

              {/* Interactive Trip Customizer / Real-time Cost Estimator */}
              <TripCustomizer
                destinations={destinations}
                currentLang={currentLang}
                currentCurrency={currentCurrency}
                onOpenBookingWithDetails={handleOpenBookingWithDetails}
              />

              {/* Signature Experiences Reel */}
              <ExperiencesSection
                currentLang={currentLang}
                onExploreDestinations={() => handleNavigatePage('destinations')}
              />

              {/* Traveler Reviews & Testimonials */}
              <TestimonialsSection
                reviews={REVIEWS}
                currentLang={currentLang}
              />
            </motion.div>
          )}

          {/* 2. ALL DESTINATIONS & COUNTRIES VIEW */}
          {currentPage === 'destinations' && (
            <motion.div
              key="page-destinations"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              <DestinationsPage
                destinations={destinations}
                currentLang={currentLang}
                currentCurrency={currentCurrency}
                onSelectDestination={handleOpenDestination}
                favorites={favorites}
                onToggleFavorite={handleToggleFavorite}
                onNavigateHome={() => handleNavigatePage('home')}
                onOpenPlanner={() => handleNavigatePage('planner')}
              />
            </motion.div>
          )}

          {/* 3. INTERACTIVE PLANNER VIEW */}
          {currentPage === 'planner' && (
            <motion.div
              key="page-planner"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="pt-20"
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
                <nav className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-2">
                  <button
                    onClick={() => handleNavigatePage('home')}
                    className="hover:text-teal-600 dark:hover:text-teal-400 transition-colors"
                  >
                    Home
                  </button>
                  <span>/</span>
                  <span className="text-teal-600 dark:text-teal-400 font-semibold">
                    Interactive Trip Customizer
                  </span>
                </nav>
              </div>

              <TripCustomizer
                destinations={destinations}
                currentLang={currentLang}
                currentCurrency={currentCurrency}
                onOpenBookingWithDetails={handleOpenBookingWithDetails}
              />
            </motion.div>
          )}

          {/* 4. STORIES / JOURNAL VIEW */}
          {currentPage === 'stories' && (
            <motion.div
              key="page-stories"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              <StoriesPage
                currentLang={currentLang}
                onNavigateHome={() => handleNavigatePage('home')}
                onExploreDestinations={() => handleNavigatePage('destinations')}
              />
            </motion.div>
          )}

          {/* 5. ABOUT / DISTINCTION VIEW */}
          {currentPage === 'about' && (
            <motion.div
              key="page-about"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              <AboutPage
                currentLang={currentLang}
                onNavigateHome={() => handleNavigatePage('home')}
                onExploreDestinations={() => handleNavigatePage('destinations')}
              />
            </motion.div>
          )}

          {/* 6. SAVED / WISHLIST VIEW */}
          {currentPage === 'saved' && (
            <motion.div
              key="page-saved"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              <SavedPage
                destinations={destinations}
                favorites={favorites}
                onToggleFavorite={handleToggleFavorite}
                onSelectDestination={handleOpenDestination}
                currentLang={currentLang}
                currentCurrency={currentCurrency}
                onNavigateHome={() => handleNavigatePage('home')}
                onExploreDestinations={() => handleNavigatePage('destinations')}
                onOpenPlanner={() => handleNavigatePage('planner')}
              />
            </motion.div>
          )}

          {/* 7. OPERATIONS & ADMIN PORTAL */}
          {currentPage === 'admin' && (
            <motion.div
              key="page-admin"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              <AdminPanel
                destinations={destinations}
                onRefreshDestinations={refreshDestinations}
                onNavigateHome={() => handleNavigatePage('home')}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Comprehensive Footer with Multi-page navigation, Language & Currency (Excluded from Admin Console) */}
      {currentPage !== 'admin' && (
        <Footer
          currentLang={currentLang}
          onSelectLang={setCurrentLang}
          theme={theme}
          onToggleTheme={handleToggleTheme}
          currentCurrency={currentCurrency}
          onSelectCurrency={setCurrentCurrency}
          onNavigatePage={handleNavigatePage}
        />
      )}

      {/* Day-by-Day Itinerary & Booking Modal */}
      <DestinationModal
        destination={selectedDestination}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        currentLang={currentLang}
        currentCurrency={currentCurrency}
        initialGuests={modalInitialGuests}
        initialTier={modalInitialTier}
      />

      {/* PWA Offline Connection Indicator */}
      <OfflineIndicator />
    </div>
  );
}
