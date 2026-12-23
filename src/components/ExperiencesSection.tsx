import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sparkles,
  Clock,
  ArrowRight,
  Compass,
  CheckCircle,
} from 'lucide-react';
import { SupportedLanguage } from '../types';
import { translations } from '../i18n/translations';

interface ExperiencesSectionProps {
  currentLang: SupportedLanguage;
  onExploreDestinations: () => void;
}

export const ExperiencesSection: React.FC<ExperiencesSectionProps> = ({
  currentLang,
  onExploreDestinations,
}) => {
  const t = translations[currentLang];
  const [activeTab, setActiveTab] = useState<number>(0);

  const experiencesData = [
    {
      id: 'wildlife',
      title: t.experiences.wildlifeTitle,
      desc: t.experiences.wildlifeDesc,
      category: 'Serengeti, Tanzania',
      duration: 'Dawn Expedition',
      badge: 'Wildlife Icon',
      image:
        'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1200&q=80',
      highlights: [
        'Exclusive 5:30 AM sunrise launch with champagne landing',
        'Float silently 500ft over migrating wildebeest herds',
        'Led by senior FAA-certified commercial aeronautical pilots',
      ],
    },
    {
      id: 'culinary',
      title: t.experiences.culinaryTitle,
      desc: t.experiences.culinaryDesc,
      category: 'Kyoto, Japan',
      duration: 'Half-Day Immersion',
      badge: 'Cultural Heritage',
      image:
        'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&w=1200&q=80',
      highlights: [
        'Rare entry to a 400-year-old registered monastery tea arbor',
        'Learn the four sacred principles: Harmony, Respect, Purity, Tranquility',
        'Private 9-course seasonal kaiseki dinner with paired artisanal sake',
      ],
    },
    {
      id: 'aurora',
      title: t.experiences.auroraTitle,
      desc: t.experiences.auroraDesc,
      category: 'Tromsø & Iceland',
      duration: 'Nightly Vigil',
      badge: 'Celestial Wonder',
      image:
        'https://images.unsplash.com/photo-1517411032315-54ef2cb783bb?auto=format&fit=crop&w=1200&q=80',
      highlights: [
        'Heated glass-domed igloo suite with uninterrupted starry zenith',
        'Dedicated astronomical photographer providing pro raw shots',
        'Geothermal mineral bath soaks beneath vibrant emerald ribbons',
      ],
    },
    {
      id: 'hiking',
      title: t.experiences.hikingTitle,
      desc: t.experiences.hikingDesc,
      category: 'Zermatt, Switzerland',
      duration: 'Full-Day Traverse',
      badge: 'Alpine Majesty',
      image:
        'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80',
      highlights: [
        'Ascend past alpine wildflower meadows facing the Matterhorn pyramid',
        'Luggage forwarding to luxury timber chalet for effortless hiking',
        'Valais glacier raclette celebration in historic mountain refuge',
      ],
    },
  ];

  const currentExp = experiencesData[activeTab];

  return (
    <section id="experiences-section" className="py-20 bg-slate-50 dark:bg-[#0b1120] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 dark:bg-teal-950/50 border border-teal-200 dark:border-teal-800 text-teal-700 dark:text-teal-300 text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t.experiences.tag}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {t.experiences.title}
          </h2>
          <p className="mt-2 text-slate-600 dark:text-slate-400 text-sm sm:text-base">
            {t.experiences.subtitle}
          </p>
        </div>

        {/* Navigation Tabs */}
        <div className="flex justify-center gap-2 sm:gap-3 flex-wrap mb-10">
          {experiencesData.map((exp, idx) => {
            const isActive = activeTab === idx;
            return (
              <button
                key={exp.id}
                id={`exp-tab-${exp.id}`}
                onClick={() => setActiveTab(idx)}
                className={`relative px-4 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                  isActive
                    ? 'text-white'
                    : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="experience-active-indicator"
                    className="absolute inset-0 bg-teal-600 dark:bg-teal-500 rounded-xl shadow-md shadow-teal-600/20"
                    transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                  />
                )}
                <span className="relative z-10">{exp.category}</span>
              </button>
            );
          })}
        </div>

        {/* Feature Showcase Card */}
        <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 overflow-hidden shadow-xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentExp.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-0"
            >
              {/* Image Section */}
              <div className="lg:col-span-7 relative min-h-[350px] lg:min-h-[480px]">
                <img
                  src={currentExp.image}
                  alt={currentExp.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4 flex gap-2">
                  <span className="px-3 py-1 rounded-full bg-slate-900/80 backdrop-blur-md text-white text-xs font-semibold">
                    {currentExp.badge}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-white/90 dark:bg-slate-900/90 backdrop-blur-md text-slate-800 dark:text-slate-200 text-xs font-semibold flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span>{currentExp.duration}</span>
                  </span>
                </div>
              </div>

              {/* Text / Details Section */}
              <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-between">
                <div>
                  <div className="text-xs uppercase tracking-wider text-teal-600 dark:text-teal-400 font-bold mb-2">
                    {currentExp.category}
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                    {currentExp.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-6">
                    {currentExp.desc}
                  </p>

                  <div className="space-y-3 mb-8">
                    {currentExp.highlights.map((h, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-300">
                        <CheckCircle className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  id={`exp-explore-btn-${currentExp.id}`}
                  onClick={onExploreDestinations}
                  className="w-full sm:w-auto self-start px-6 py-3 rounded-xl bg-teal-600 hover:bg-teal-700 dark:bg-teal-500 dark:hover:bg-teal-600 text-white text-xs font-semibold shadow-md flex items-center justify-center gap-2 transition-transform active:scale-95"
                >
                  <Compass className="w-4 h-4" />
                  <span>{t.hero.exploreBtn}</span>
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
