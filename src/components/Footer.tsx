import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Compass,
  Mail,
  Send,
  CheckCircle2,
  Globe,
  Sun,
  Moon,
  Heart,
  ShieldCheck,
  Lock,
} from 'lucide-react';
import { SupportedLanguage, SupportedCurrency, ThemeMode, AppPage } from '../types';
import { SUPPORTED_LANGUAGES, translations } from '../i18n/translations';
import { BrandLogo } from './BrandLogo';
import { createSubscriber } from '../services/api';

interface FooterProps {
  currentLang: SupportedLanguage;
  onSelectLang: (lang: SupportedLanguage) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  currentCurrency: SupportedCurrency;
  onSelectCurrency: (curr: SupportedCurrency) => void;
  onNavigatePage: (page: AppPage) => void;
}

export const Footer: React.FC<FooterProps> = ({
  currentLang,
  onSelectLang,
  theme,
  onToggleTheme,
  currentCurrency,
  onSelectCurrency,
  onNavigatePage,
}) => {
  const t = translations[currentLang];
  const [emailInput, setEmailInput] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (emailInput.trim()) {
      try {
        await createSubscriber(emailInput.trim(), 'footer_newsletter');
      } catch (err) {
        console.warn('Subscriber api notification:', err);
      }
      setSubscribed(true);
      setEmailInput('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  const currencies: SupportedCurrency[] = ['USD', 'EUR', 'GBP', 'JPY'];

  return (
    <footer className="bg-slate-900 dark:bg-slate-950 text-slate-300 border-t border-slate-800 transition-colors duration-300">
      {/* Newsletter Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 border-b border-slate-800">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6">
            <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              {t.newsletter.title}
            </h3>
            <p className="mt-2 text-xs sm:text-sm text-slate-400 max-w-lg leading-relaxed">
              {t.newsletter.subtitle}
            </p>
          </div>

          <div className="lg:col-span-6">
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  id="newsletter-email-input"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder={t.newsletter.placeholder}
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>
              <button
                type="submit"
                id="newsletter-submit-btn"
                className="px-6 py-3 rounded-xl bg-teal-500 hover:bg-teal-600 text-white text-xs font-bold shadow-md transition-all flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <span>{t.newsletter.subscribe}</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>

            <AnimatePresence>
              {subscribed && (
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-2 text-xs text-teal-400 flex items-center gap-1.5"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{t.newsletter.successMessage}</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Main Footer Links & Controls */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 mb-12">
          {/* Brand Col */}
          <div className="lg:col-span-4">
            <button
              onClick={() => onNavigatePage('home')}
              className="mb-4 text-left group focus:outline-none"
              title="Voyage Expeditions"
            >
              <BrandLogo size="md" variant="footer" />
            </button>
            <p className="text-xs text-slate-400 leading-relaxed mb-6 max-w-sm">
              {t.footer.brandDesc}
            </p>

            {/* Night mode & Language Quick Controls in footer */}
            <div className="flex flex-wrap items-center gap-3">
              {/* Theme Toggle Button */}
              <button
                id="footer-theme-toggle"
                onClick={onToggleTheme}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs text-slate-200 transition-colors"
              >
                {theme === 'dark' ? (
                  <>
                    <Sun className="w-3.5 h-3.5 text-amber-400" />
                    <span>{t.footer.lightTheme}</span>
                  </>
                ) : (
                  <>
                    <Moon className="w-3.5 h-3.5 text-slate-300" />
                    <span>{t.footer.darkTheme}</span>
                  </>
                )}
              </button>

              {/* Currency pills */}
              <div className="flex rounded-lg bg-slate-800 p-0.5 border border-slate-700">
                {currencies.map((c) => (
                  <button
                    key={c}
                    id={`footer-curr-${c}`}
                    onClick={() => onSelectCurrency(c)}
                    className={`px-2 py-1 rounded text-[11px] font-semibold transition-all ${
                      currentCurrency === c
                        ? 'bg-teal-500 text-white shadow-sm'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Links Column 1: Expeditions Pages */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Explore Pages
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button
                  onClick={() => onNavigatePage('home')}
                  className="hover:text-teal-400 transition-colors text-left"
                >
                  Expedition Portal (Home)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigatePage('destinations')}
                  className="hover:text-teal-400 transition-colors text-left"
                >
                  All 19 Countries & Destinations
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigatePage('planner')}
                  className="hover:text-teal-400 transition-colors text-left"
                >
                  Interactive Trip Customizer
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigatePage('stories')}
                  className="hover:text-teal-400 transition-colors text-left"
                >
                  Travel Journal & Dispatches
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigatePage('about')}
                  className="hover:text-teal-400 transition-colors text-left"
                >
                  Why Voyage & 4 Guarantees
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigatePage('saved')}
                  className="hover:text-teal-400 transition-colors text-left text-rose-400"
                >
                  Saved Wishlist Portfolio
                </button>
              </li>
            </ul>
          </div>

          {/* Links Column 2: Regions & Destinations */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Featured Regions
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button
                  onClick={() => onNavigatePage('destinations')}
                  className="hover:text-teal-400 transition-colors"
                >
                  Asia (Japan, Bhutan, Bali...)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigatePage('destinations')}
                  className="hover:text-teal-400 transition-colors"
                >
                  Europe (Italy, Norway, Swiss...)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigatePage('destinations')}
                  className="hover:text-teal-400 transition-colors"
                >
                  Africa (Tanzania, Morocco...)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigatePage('destinations')}
                  className="hover:text-teal-400 transition-colors"
                >
                  Americas (Peru, Patagonia...)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigatePage('destinations')}
                  className="hover:text-teal-400 transition-colors"
                >
                  Oceania (New Zealand, Reef...)
                </button>
              </li>
            </ul>
          </div>

          {/* Links Column 3: Languages Picker Grid */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              {t.footer.language} (6 Languages)
            </h4>
            <div className="grid grid-cols-2 gap-2">
              {SUPPORTED_LANGUAGES.map((l) => (
                <button
                  key={l.code}
                  id={`footer-lang-${l.code}`}
                  onClick={() => onSelectLang(l.code)}
                  className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs transition-colors text-left ${
                    currentLang === l.code
                      ? 'bg-teal-500/20 text-teal-300 border border-teal-500/30'
                      : 'hover:bg-slate-800 text-slate-400'
                  }`}
                >
                  <span>{l.flag}</span>
                  <span>{l.nativeName}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom copyright line */}
        <div className="pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            &copy; {new Date().getFullYear()} Voyage Travel Expeditions. {t.footer.allRights}
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <button
              id="footer-admin-portal-link"
              onClick={() => onNavigatePage('admin')}
              className="text-slate-600 hover:text-teal-400 transition-colors flex items-center gap-1.5 text-[11px] font-medium"
              title="Staff & Expeditions Admin Console"
            >
              <Lock className="w-3 h-3 text-slate-500 hover:text-teal-400 transition-colors" />
              <span>Staff Portal</span>
            </button>
            <div className="flex items-center gap-1 text-slate-400">
              <span>Mindful expeditions across 19 countries</span>
              <Compass className="w-3.5 h-3.5 text-teal-400 inline" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
