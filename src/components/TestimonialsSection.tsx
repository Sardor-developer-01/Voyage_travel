import React from 'react';
import { motion } from 'motion/react';
import {
  Star,
  Quote,
  ShieldCheck,
  Award,
  Globe2,
  Clock,
  Sparkles,
} from 'lucide-react';
import { TravelerReview, SupportedLanguage } from '../types';
import { translations } from '../i18n/translations';

interface TestimonialsSectionProps {
  reviews: TravelerReview[];
  currentLang: SupportedLanguage;
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({
  reviews,
  currentLang,
}) => {
  const t = translations[currentLang];

  const distinctionCards = [
    {
      icon: <Globe2 className="w-4 h-4 text-teal-600 dark:text-teal-400" />,
      title: t.guarantee.g1Title,
      desc: t.guarantee.g1Desc,
      image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=800&q=80',
    },
    {
      icon: <Sparkles className="w-4 h-4 text-teal-600 dark:text-teal-400" />,
      title: t.guarantee.g2Title,
      desc: t.guarantee.g2Desc,
      image: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=800&q=80',
    },
    {
      icon: <Clock className="w-4 h-4 text-teal-600 dark:text-teal-400" />,
      title: t.guarantee.g3Title,
      desc: t.guarantee.g3Desc,
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
    },
    {
      icon: <ShieldCheck className="w-4 h-4 text-teal-600 dark:text-teal-400" />,
      title: t.guarantee.g4Title,
      desc: t.guarantee.g4Desc,
      image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80',
    },
  ];

  return (
    <section id="stories-section" className="py-20 bg-white dark:bg-slate-900 border-t border-slate-200/80 dark:border-slate-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 dark:bg-teal-950/50 border border-teal-200 dark:border-teal-800 text-teal-700 dark:text-teal-300 text-xs font-semibold mb-3">
            <Quote className="w-3.5 h-3.5" />
            <span>{t.reviews.tag}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {t.reviews.title}
          </h2>
          <p className="mt-2 text-slate-600 dark:text-slate-400 text-sm sm:text-base">
            {t.reviews.subtitle}
          </p>
        </div>

        {/* Reviews Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {reviews.map((rev, idx) => (
            <motion.div
              key={rev.id}
              id={`review-card-${rev.id}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div>
                {/* Star rating */}
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>

                <div className="text-xs font-semibold text-teal-600 dark:text-teal-400 mb-2">
                  {rev.tripTitle}
                </div>

                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed italic mb-6">
                  &ldquo;{rev.comment}&rdquo;
                </p>
              </div>

              {/* Author footer */}
              <div className="flex items-center gap-3 pt-4 border-t border-slate-200/60 dark:border-slate-700/60">
                <img
                  src={rev.avatar}
                  alt={rev.author}
                  className="w-10 h-10 rounded-full object-cover border-2 border-white dark:border-slate-700 shadow-sm"
                />
                <div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white">
                    {rev.author}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    {rev.location} • {rev.date}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* The Voyage Distinction Guarantee Section */}
        <div id="distinction-section" className="pt-12 border-t border-slate-200/80 dark:border-slate-800">
          <div className="text-center max-w-xl mx-auto mb-10">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
              {t.guarantee.title}
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {distinctionCards.map((card, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="group rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 overflow-hidden shadow-sm hover:shadow-xl hover:border-teal-500/40 dark:hover:border-teal-500/40 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Card Image Banner */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-slate-200 dark:bg-slate-700">
                    <img
                      src={card.image}
                      alt={card.title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80';
                      }}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent opacity-60" />
                    
                    {/* Floating Frosted Icon Badge */}
                    <div className="absolute bottom-3 left-3 w-8 h-8 rounded-lg bg-white/90 dark:bg-slate-900/90 backdrop-blur-md flex items-center justify-center shadow-md border border-white/20">
                      {card.icon}
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-5">
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-1.5 group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
                      {card.title}
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
