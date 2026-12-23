import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Compass,
  Moon,
  Sun,
  Globe,
  Check,
  ChevronDown,
  Menu,
  X,
  Sparkles,
  Heart,
  BookOpen,
  MapPin,
  Calendar,
} from 'lucide-react';
import { SupportedLanguage, SupportedCurrency, ThemeMode, AppPage } from '../types';
import { SUPPORTED_LANGUAGES, translations } from '../i18n/translations';
import { DESTINATIONS } from '../data/destinations';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  currentPage: AppPage;
  onNavigatePage: (page: AppPage) => void;
  currentLang: SupportedLanguage;
  onSelectLang: (lang: SupportedLanguage) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  currentCurrency: SupportedCurrency;
  onSelectCurrency: (currency: SupportedCurrency) => void;
  onOpenBooking: () => void;
  favoritesCount?: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigatePage,
  currentLang,
  onSelectLang,
  theme,
  onToggleTheme,
  currentCurrency,
  onSelectCurrency,
  onOpenBooking,
  favoritesCount = 0,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [currencyMenuOpen, setCurrencyMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const langRef = useRef<HTMLDivElement>(null);
  const currencyRef = useRef<HTMLDivElement>(null);

  const t = translations[currentLang];
  const currentLangMeta =
    SUPPORTED_LANGUAGES.find((l) => l.code === currentLang) || SUPPORTED_LANGUAGES[0];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(event.target as Node)) {
        setLangMenuOpen(false);
      }
      if (currencyRef.current && !currencyRef.current.contains(event.target as Node)) {
        setCurrencyMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const currencies: SupportedCurrency[] = ['USD', 'EUR', 'GBP', 'JPY'];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled || currentPage !== 'home'
          ? 'bg-white/95 dark:bg-slate-900/95 backdrop-blur-md shadow-sm border-b border-slate-200/80 dark:border-slate-800/80 py-4 sm:py-4.5'
          : 'bg-white/85 dark:bg-slate-950/75 backdrop-blur-md border-b border-slate-200/50 dark:border-slate-800/50 py-5 sm:py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <button
            id="nav-brand-logo"
            onClick={() => onNavigatePage('home')}
            className="group cursor-pointer text-left focus:outline-none pr-4"
            title="Voyage Expeditions - Home"
          >
            <BrandLogo size="md" variant="navbar" />
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7 xl:gap-9">
            <button
              id="nav-link-home"
              onClick={() => onNavigatePage('home')}
              className={`text-xs font-semibold uppercase tracking-wider transition-colors relative py-1.5 px-0.5 ${
                currentPage === 'home'
                  ? 'text-teal-600 dark:text-teal-400 font-bold'
                  : 'text-slate-700 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400'
              }`}
            >
              Home
              {currentPage === 'home' && (
                <motion.div
                  layoutId="activeNavIndicator"
                  className="absolute -bottom-1.5 left-0 right-0 h-0.5 bg-teal-600 dark:bg-teal-400 rounded-full"
                />
              )}
            </button>

            <button
              id="nav-link-destinations"
              onClick={() => onNavigatePage('destinations')}
              className={`text-xs font-semibold uppercase tracking-wider transition-colors relative py-1.5 px-0.5 flex items-center gap-1.5 ${
                currentPage === 'destinations'
                  ? 'text-teal-600 dark:text-teal-400 font-bold'
                  : 'text-slate-700 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400'
              }`}
            >
              <span>{t.nav.destinations}</span>
              <span className="px-1.5 py-0.2 rounded-full text-[9px] bg-teal-100 dark:bg-teal-900/60 text-teal-700 dark:text-teal-300 font-bold">
                {DESTINATIONS.length}
              </span>
              {currentPage === 'destinations' && (
                <motion.div
                  layoutId="activeNavIndicator"
                  className="absolute -bottom-1.5 left-0 right-0 h-0.5 bg-teal-600 dark:bg-teal-400 rounded-full"
                />
              )}
            </button>

            <button
              id="nav-link-planner"
              onClick={() => onNavigatePage('planner')}
              className={`text-xs font-semibold uppercase tracking-wider transition-colors relative py-1.5 px-0.5 ${
                currentPage === 'planner'
                  ? 'text-teal-600 dark:text-teal-400 font-bold'
                  : 'text-slate-700 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400'
              }`}
            >
              {t.nav.planner}
              {currentPage === 'planner' && (
                <motion.div
                  layoutId="activeNavIndicator"
                  className="absolute -bottom-1.5 left-0 right-0 h-0.5 bg-teal-600 dark:bg-teal-400 rounded-full"
                />
              )}
            </button>

            <button
              id="nav-link-stories"
              onClick={() => onNavigatePage('stories')}
              className={`text-xs font-semibold uppercase tracking-wider transition-colors relative py-1.5 px-0.5 ${
                currentPage === 'stories'
                  ? 'text-teal-600 dark:text-teal-400 font-bold'
                  : 'text-slate-700 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400'
              }`}
            >
              Journal
              {currentPage === 'stories' && (
                <motion.div
                  layoutId="activeNavIndicator"
                  className="absolute -bottom-1.5 left-0 right-0 h-0.5 bg-teal-600 dark:bg-teal-400 rounded-full"
                />
              )}
            </button>

            <button
              id="nav-link-about"
              onClick={() => onNavigatePage('about')}
              className={`text-xs font-semibold uppercase tracking-wider transition-colors relative py-1.5 px-0.5 ${
                currentPage === 'about'
                  ? 'text-teal-600 dark:text-teal-400 font-bold'
                  : 'text-slate-700 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400'
              }`}
            >
              {t.nav.about}
              {currentPage === 'about' && (
                <motion.div
                  layoutId="activeNavIndicator"
                  className="absolute -bottom-1.5 left-0 right-0 h-0.5 bg-teal-600 dark:bg-teal-400 rounded-full"
                />
              )}
            </button>

            {/* Saved Wishlist Link with Badge */}
            <button
              id="nav-link-saved"
              onClick={() => onNavigatePage('saved')}
              className={`text-xs font-semibold uppercase tracking-wider transition-colors relative py-1.5 px-0.5 flex items-center gap-1.5 ${
                currentPage === 'saved'
                  ? 'text-rose-600 dark:text-rose-400 font-bold'
                  : 'text-slate-700 dark:text-slate-300 hover:text-rose-600 dark:hover:text-rose-400'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${favoritesCount > 0 ? 'fill-rose-500 text-rose-500' : ''}`} />
              <span>{(t.nav as any).wishlist || 'Wishlist'}</span>
              {favoritesCount > 0 && (
                <span className="px-1.5 py-0.2 rounded-full text-[9px] bg-rose-500 text-white font-bold">
                  {favoritesCount}
                </span>
              )}
              {currentPage === 'saved' && (
                <motion.div
                  layoutId="activeNavIndicator"
                  className="absolute -bottom-1.5 left-0 right-0 h-0.5 bg-rose-500 rounded-full"
                />
              )}
            </button>
          </nav>

          {/* Controls: Language, Currency, Night Mode & CTA */}
          <div className="hidden md:flex items-center gap-3.5 sm:gap-4.5 pl-2">
            {/* Language Switcher Dropdown */}
            <div className="relative" ref={langRef}>
              <button
                id="language-switcher-button"
                aria-label="Switch Language"
                onClick={() => {
                  setLangMenuOpen(!langMenuOpen);
                  setCurrencyMenuOpen(false);
                }}
                className="flex items-center gap-2 px-3 py-2 rounded-xl border border-slate-200/80 dark:border-slate-700 bg-white/80 dark:bg-slate-800/80 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700/70 transition-all cursor-pointer"
              >
                <span className="text-sm" aria-hidden="true">
                  {currentLangMeta.flag}
                </span>
                <span>{currentLangMeta.nativeName}</span>
                <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform ${langMenuOpen ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {langMenuOpen && (
                  <motion.div
                    id="language-dropdown-menu"
                    initial={{ opacity: 0, y: 8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 mt-2 w-48 rounded-xl bg-white dark:bg-slate-800 shadow-xl border border-slate-200 dark:border-slate-700 py-1.5 z-50 overflow-hidden"
                  >
                    <div className="px-3 py-1.5 border-b border-slate-100 dark:border-slate-700 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                      {t.footer.language}
                    </div>
                    {SUPPORTED_LANGUAGES.map((lang) => (
                      <button
                        key={lang.code}
                        id={`lang-option-${lang.code}`}
                        onClick={() => {
                          onSelectLang(lang.code);
                          setLangMenuOpen(false);
                        }}
                        className={`w-full flex items-center justify-between px-3 py-2 text-xs text-left transition-colors ${
                          currentLang === lang.code
                            ? 'bg-teal-50 dark:bg-teal-950/40 text-teal-700 dark:text-teal-300 font-semibold'
                            : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/60'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span className="text-base">{lang.flag}</span>
                          <div>
                            <div>{lang.nativeName}</div>
                            <div className="text-[10px] text-slate-400 font-normal">{lang.name}</div>
                          </div>
                        </div>
                        {currentLang === lang.code && <Check className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Currency Selector */}
            <div className="relative" ref={currencyRef}>
              <button
                id="currency-switcher-button"
                aria-label="Select Currency"
                onClick={() => {
                  setCurrencyMenuOpen(!currencyMenuOpen);
                  setLangMenuOpen(false);
                }}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200/80 dark:border-slate-700 bg-white/80 dark:bg-slate-800/80 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700/70 transition-all cursor-pointer"
              >
                <span>{currentCurrency}</span>
                <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform ${currencyMenuOpen ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {currencyMenuOpen && (
                  <motion.div
                    id="currency-dropdown-menu"
                    initial={{ opacity: 0, y: 8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 mt-2 w-28 rounded-xl bg-white dark:bg-slate-800 shadow-xl border border-slate-200 dark:border-slate-700 py-1.5 z-50"
                  >
                    {currencies.map((curr) => (
                      <button
                        key={curr}
                        id={`curr-option-${curr}`}
                        onClick={() => {
                          onSelectCurrency(curr);
                          setCurrencyMenuOpen(false);
                        }}
                        className={`w-full flex items-center justify-between px-3 py-1.5 text-xs text-left transition-colors ${
                          currentCurrency === curr
                            ? 'bg-teal-50 dark:bg-teal-950/40 text-teal-700 dark:text-teal-300 font-semibold'
                            : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/60'
                        }`}
                      >
                        <span>{curr}</span>
                        {currentCurrency === curr && <Check className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Night Mode Switcher Button */}
            <motion.button
              id="night-mode-toggle-button"
              aria-label={theme === 'dark' ? 'Switch to daylight mode' : 'Switch to night mode'}
              onClick={onToggleTheme}
              whileTap={{ scale: 0.92 }}
              className="relative p-2.5 rounded-xl border border-slate-200/80 dark:border-slate-700 bg-white/80 dark:bg-slate-800/80 text-slate-700 dark:text-amber-400 hover:bg-slate-100 dark:hover:bg-slate-700/70 transition-colors cursor-pointer"
            >
              <AnimatePresence mode="wait">
                {theme === 'dark' ? (
                  <motion.div
                    key="sun"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Sun className="w-4 h-4 text-amber-400" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="moon"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Moon className="w-4 h-4 text-slate-700" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>

            {/* Plan Journey Primary CTA Button */}
            <button
              id="nav-cta-plan-journey"
              onClick={onOpenBooking}
              className="ml-2 inline-flex items-center gap-2 px-4.5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 dark:bg-teal-500 dark:hover:bg-teal-600 text-white text-xs font-semibold shadow-sm transition-all hover:shadow-teal-500/25 active:scale-95 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t.nav.bookNow}</span>
            </button>
          </div>

          {/* Mobile Menu & Night Mode Buttons */}
          <div className="flex lg:hidden items-center gap-2.5">
            {/* Mobile Wishlist Icon */}
            <button
              onClick={() => onNavigatePage('saved')}
              className="relative p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-800 text-rose-500"
              aria-label="Wishlist"
            >
              <Heart className={`w-4 h-4 ${favoritesCount > 0 ? 'fill-rose-500' : ''}`} />
              {favoritesCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[9px] font-bold flex items-center justify-center">
                  {favoritesCount}
                </span>
              )}
            </button>

            <button
              id="mobile-night-mode-btn"
              aria-label="Toggle Night Mode"
              onClick={onToggleTheme}
              className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-800 text-slate-700 dark:text-amber-400"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              id="mobile-menu-toggle-btn"
              aria-label="Open Navigation Menu"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-800 text-slate-800 dark:text-white"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-menu-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-lg px-4 pt-3 pb-6 shadow-xl"
          >
            <div className="flex flex-col gap-2">
              <button
                onClick={() => {
                  onNavigatePage('home');
                  setMobileMenuOpen(false);
                }}
                className={`text-left py-2 px-3 rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors ${
                  currentPage === 'home'
                    ? 'bg-teal-50 dark:bg-teal-950/50 text-teal-600 dark:text-teal-400 font-bold'
                    : 'text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                {(t.nav as any).home || 'Home'}
              </button>

              <button
                onClick={() => {
                  onNavigatePage('destinations');
                  setMobileMenuOpen(false);
                }}
                className={`text-left py-2 px-3 rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors flex items-center justify-between ${
                  currentPage === 'destinations'
                    ? 'bg-teal-50 dark:bg-teal-950/50 text-teal-600 dark:text-teal-400 font-bold'
                    : 'text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                <span>{t.nav.destinations}</span>
                <span className="px-2 py-0.5 rounded-full text-[10px] bg-teal-100 dark:bg-teal-900 text-teal-700 dark:text-teal-300 font-bold">
                  {DESTINATIONS.length}
                </span>
              </button>

              <button
                onClick={() => {
                  onNavigatePage('planner');
                  setMobileMenuOpen(false);
                }}
                className={`text-left py-2 px-3 rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors ${
                  currentPage === 'planner'
                    ? 'bg-teal-50 dark:bg-teal-950/50 text-teal-600 dark:text-teal-400 font-bold'
                    : 'text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                {t.nav.planner}
              </button>

              <button
                onClick={() => {
                  onNavigatePage('stories');
                  setMobileMenuOpen(false);
                }}
                className={`text-left py-2 px-3 rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors ${
                  currentPage === 'stories'
                    ? 'bg-teal-50 dark:bg-teal-950/50 text-teal-600 dark:text-teal-400 font-bold'
                    : 'text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                {t.nav.stories}
              </button>

              <button
                onClick={() => {
                  onNavigatePage('about');
                  setMobileMenuOpen(false);
                }}
                className={`text-left py-2 px-3 rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors ${
                  currentPage === 'about'
                    ? 'bg-teal-50 dark:bg-teal-950/50 text-teal-600 dark:text-teal-400 font-bold'
                    : 'text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                {t.nav.about}
              </button>

              <button
                onClick={() => {
                  onNavigatePage('saved');
                  setMobileMenuOpen(false);
                }}
                className={`text-left py-2 px-3 rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors flex items-center justify-between ${
                  currentPage === 'saved'
                    ? 'bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-400 font-bold'
                    : 'text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Heart className={`w-3.5 h-3.5 ${favoritesCount > 0 ? 'fill-rose-500 text-rose-500' : ''}`} />
                  <span>{(t.nav as any).wishlist || 'Wishlist'}</span>
                </div>
                {favoritesCount > 0 && (
                  <span className="px-2 py-0.5 rounded-full text-[10px] bg-rose-500 text-white font-bold">
                    {favoritesCount}
                  </span>
                )}
              </button>

              {/* Mobile Language & Currency */}
              <div className="pt-3 mt-2 border-t border-slate-200 dark:border-slate-800 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-500">{t.footer.language}:</span>
                  <div className="flex flex-wrap gap-1">
                    {SUPPORTED_LANGUAGES.map((l) => (
                      <button
                        key={l.code}
                        onClick={() => {
                          onSelectLang(l.code);
                          setMobileMenuOpen(false);
                        }}
                        className={`px-2 py-1 rounded text-xs ${
                          currentLang === l.code
                            ? 'bg-teal-600 text-white font-bold'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        {l.flag} {l.code.toUpperCase()}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-500">Currency:</span>
                  <div className="flex gap-1">
                    {currencies.map((curr) => (
                      <button
                        key={curr}
                        onClick={() => {
                          onSelectCurrency(curr);
                          setMobileMenuOpen(false);
                        }}
                        className={`px-2.5 py-1 rounded text-xs font-semibold ${
                          currentCurrency === curr
                            ? 'bg-teal-600 text-white'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        {curr}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenBooking();
                  }}
                  className="w-full mt-2 py-2.5 rounded-xl bg-teal-600 text-white text-xs font-bold shadow-md text-center"
                >
                  {t.nav.bookNow}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
