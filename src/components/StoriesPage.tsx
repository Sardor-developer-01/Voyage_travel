import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  BookOpen,
  Clock,
  X,
  Share2,
  Sparkles,
  ArrowRight,
  Quote,
  Check,
  Camera,
  MapPin,
  Image as ImageIcon,
  Compass,
} from 'lucide-react';
import { TRAVEL_ARTICLES, TravelArticle } from '../data/articles';
import { SupportedLanguage } from '../types';
import { translations } from '../i18n/translations';

interface StoriesPageProps {
  currentLang: SupportedLanguage;
  onNavigateHome: () => void;
  onExploreDestinations: () => void;
}

export const StoriesPage: React.FC<StoriesPageProps> = ({
  currentLang,
  onNavigateHome,
  onExploreDestinations,
}) => {
  const t = translations[currentLang];
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeArticle, setActiveArticle] = useState<TravelArticle | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);
  const [selectedGalleryPhoto, setSelectedGalleryPhoto] = useState<string | null>(null);

  const isUz = currentLang === 'uz';
  const isRu = currentLang === 'ru';

  const categories = [
    { key: 'All', label: isUz ? 'Barchasi' : isRu ? 'Все' : 'All' },
    { key: 'Culture', label: isUz ? 'Madaniyat' : isRu ? 'Культура' : 'Culture' },
    { key: 'Wildlife', label: isUz ? 'Yovvoyi Tabiat' : isRu ? 'Дикая природа' : 'Wildlife' },
    { key: 'Adventure', label: isUz ? 'Sarguzasht' : isRu ? 'Приключения' : 'Adventure' },
    { key: 'Mindfulness', label: isUz ? 'Sokinlik' : isRu ? 'Осознанность' : 'Mindfulness' },
    { key: 'Culinary', label: isUz ? 'Gastronomiya' : isRu ? 'Гастрономия' : 'Culinary' },
  ];

  const filteredArticles =
    selectedCategory === 'All'
      ? TRAVEL_ARTICLES
      : TRAVEL_ARTICLES.filter((a) => a.category === selectedCategory);

  const featuredArticle = TRAVEL_ARTICLES[0];

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleImageFallback = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    e.currentTarget.src = '/images/jordan_petra.jpg';
  };

  return (
    <div className="pt-32 sm:pt-36 pb-20 min-h-screen bg-slate-50 dark:bg-[#0b1120] transition-colors duration-300">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-4">
          <button onClick={onNavigateHome} className="hover:text-teal-600 dark:hover:text-teal-400 transition-colors">
            {t.nav.home}
          </button>
          <span>/</span>
          <span className="text-teal-600 dark:text-teal-400 font-semibold">
            {isUz ? 'Sayohat Jurnali & Dala Eslatmalari' : isRu ? 'Журнал экспедиций и репортажи' : 'Traveler Journal & Field Dispatches'}
          </span>
        </nav>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-slate-200 dark:border-slate-800">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800 text-teal-700 dark:text-teal-300 text-xs font-semibold mb-2">
              <BookOpen className="w-3.5 h-3.5" />
              <span>{isUz ? 'Dala Kundaligi & Maqolalar' : isRu ? 'Полевые заметки' : 'Dispatches from the Trail'}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {isUz ? 'Voyage Sayohat Jurnali' : isRu ? 'Журнал Voyage Travel' : 'The Voyage Journal'}
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
              {isUz
                ? 'Ekspeditsiya yetakchilari, olimlar va sayohatchilar tomonidan yozilgan chuqur hikoyalar, jonli fotoreportajlar va qadimiy meros xotiralari.'
                : isRu
                ? 'Глубокие очерки, фоторепортажи и полевые заметки от руководителей наших экспедиций, биологов и путешественников.'
                : 'Thoughtful essays, indigenous wisdom, and field notes penned by our expedition directors, naturalists, and mindful travelers.'}
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setSelectedCategory(cat.key)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  selectedCategory === cat.key
                    ? 'bg-teal-600 text-white shadow-sm scale-105'
                    : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Featured Cover Story Banner with Rich Image */}
      {selectedCategory === 'All' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
          <div
            id="featured-story-banner"
            onClick={() => setActiveArticle(featuredArticle)}
            className="group relative rounded-3xl overflow-hidden bg-slate-900 text-white cursor-pointer shadow-xl border border-slate-800 transition-all hover:shadow-2xl hover:border-teal-500/50"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[460px]">
              {/* Image side with photo badge */}
              <div className="lg:col-span-7 relative overflow-hidden min-h-[280px] lg:min-h-[460px]">
                <img
                  src={featuredArticle.heroImage}
                  alt={featuredArticle.title}
                  onError={handleImageFallback}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent lg:hidden" />
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-teal-500 text-white shadow-md flex items-center gap-1.5">
                    <Sparkles className="w-3 h-3" />
                    <span>{isUz ? 'Bosh Muqova Hikoyasi' : isRu ? 'Главный репортаж' : 'Featured Cover Story'}</span>
                  </span>
                </div>
                <div className="absolute bottom-4 left-4 hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-black/60 backdrop-blur-md text-white text-xs">
                  <Camera className="w-3.5 h-3.5 text-teal-400" />
                  <span>{isUz ? '3 ta eksklyuziv fotosurat bilan' : 'Includes 3 field dispatch photos'}</span>
                </div>
              </div>

              {/* Text side */}
              <div className="lg:col-span-5 p-8 lg:p-10 flex flex-col justify-between bg-slate-900/95 lg:bg-slate-900">
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs font-semibold text-teal-400 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{featuredArticle.country}</span>
                    </span>
                    <span className="text-slate-500">•</span>
                    <span className="text-xs text-slate-400 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{featuredArticle.readTime}</span>
                    </span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-extrabold text-white group-hover:text-teal-300 transition-colors leading-tight mb-4">
                    {featuredArticle.title}
                  </h2>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6">
                    {featuredArticle.excerpt}
                  </p>

                  <div className="p-4 rounded-xl bg-slate-800/90 border border-slate-700 italic text-xs text-teal-200">
                    &ldquo;{featuredArticle.keyQuote}&rdquo;
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img
                      src={featuredArticle.author.avatar}
                      alt={featuredArticle.author.name}
                      onError={(e) => { e.currentTarget.src = '/images/china_great_wall.jpg'; }}
                      className="w-10 h-10 rounded-full object-cover border-2 border-teal-500"
                    />
                    <div>
                      <div className="text-xs font-bold text-white">{featuredArticle.author.name}</div>
                      <div className="text-[11px] text-slate-400">{featuredArticle.author.role}</div>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-400 group-hover:translate-x-1.5 transition-transform">
                    <span>{isUz ? 'Maqolani O‘qish' : isRu ? 'Читать статью' : 'Read Dispatch'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Grid of Articles with Verified High-Res Photos */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Camera className="w-5 h-5 text-teal-600 dark:text-teal-400" />
            <span>
              {isUz
                ? 'Dala Maqolalari & Fotoreportajlar'
                : isRu
                ? 'Статьи и фоторепортажи'
                : 'Recent Field Articles & Photo Essays'}
            </span>
          </h2>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            {filteredArticles.length} {isUz ? 'ta maqola' : 'dispatches'}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredArticles.map((article, idx) => (
            <motion.article
              key={article.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              onClick={() => setActiveArticle(article)}
              className="group flex flex-col rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-xl hover:border-teal-500/50 dark:hover:border-teal-500/50 transition-all duration-300 overflow-hidden cursor-pointer"
            >
              {/* Image banner */}
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-slate-800">
                <img
                  src={article.heroImage}
                  alt={article.title}
                  loading="lazy"
                  onError={handleImageFallback}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

                <div className="absolute top-3 left-3 flex items-center gap-1.5">
                  <span className="px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-slate-950/80 text-white backdrop-blur-xs flex items-center gap-1">
                    <MapPin className="w-2.5 h-2.5 text-teal-400" />
                    <span>{article.country}</span>
                  </span>
                  <span className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-teal-600 text-white">
                    {article.category}
                  </span>
                </div>

                <div className="absolute bottom-3 right-3 px-2 py-0.5 rounded-md bg-black/60 backdrop-blur-md text-white text-[11px] flex items-center gap-1">
                  <Clock className="w-3 h-3 text-teal-400" />
                  <span>{article.readTime}</span>
                </div>

                {article.galleryImages && article.galleryImages.length > 0 && (
                  <div className="absolute bottom-3 left-3 px-2 py-0.5 rounded-md bg-black/60 backdrop-blur-md text-teal-300 text-[10px] font-medium flex items-center gap-1">
                    <ImageIcon className="w-3 h-3" />
                    <span>+{article.galleryImages.length} {isUz ? 'rasm' : 'photos'}</span>
                  </div>
                )}
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors line-clamp-2 leading-snug mb-2">
                    {article.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-3 leading-relaxed mb-4">
                    {article.excerpt}
                  </p>
                </div>

                {/* Author Footer */}
                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <img
                      src={article.author.avatar}
                      alt={article.author.name}
                      onError={(e) => { e.currentTarget.src = '/images/china_great_wall.jpg'; }}
                      className="w-7 h-7 rounded-full object-cover border border-teal-500/40"
                    />
                    <div className="text-[11px]">
                      <div className="font-bold text-slate-900 dark:text-white leading-none">
                        {article.author.name}
                      </div>
                      <div className="text-slate-400 text-[10px] mt-0.5">{article.publishDate}</div>
                    </div>
                  </div>

                  <span className="text-teal-600 dark:text-teal-400 text-xs font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    <span>{isUz ? 'O‘qish' : 'Read'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Call to action section with Photo Collage */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden bg-slate-900 text-white border border-slate-800 p-8 sm:p-12">
          {/* Background image overlay */}
          <div
            className="absolute inset-0 bg-cover bg-center opacity-20"
            style={{ backgroundImage: `url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1400&q=80')` }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-teal-950/70" />

          <div className="relative z-10 max-w-2xl mx-auto text-center">
            <Sparkles className="w-8 h-8 text-teal-400 mx-auto mb-3" />
            <h3 className="text-2xl sm:text-3xl font-bold mb-3 tracking-tight">
              {isUz
                ? 'Hikoyalarni O‘z Haqiqatingizga Aylantiring'
                : isRu
                ? 'Превратите истории в своё путешествие'
                : 'Turn Stories into Your Next Reality'}
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6">
              {isUz
                ? 'Jurnalimizdagi har bir sayohat yo‘nalishi buyurtma uchun tayyor. O‘z shaxsiy marshrutingizni tuzing yoki guruhli ekspeditsiyaga qo‘shiling.'
                : isRu
                ? 'Каждая экспедиция из нашего журнала доступна для бронирования — в мини-группе или по индивидуальному маршруту.'
                : 'Every expedition featured in our journal is available for booking, either as an intimate small-group departure or a private bespoke itinerary.'}
            </p>
            <button
              onClick={onExploreDestinations}
              className="px-6 py-3.5 rounded-xl bg-teal-500 hover:bg-teal-600 text-white font-bold text-xs shadow-lg transition-all hover:scale-105 cursor-pointer inline-flex items-center gap-2"
            >
              <Compass className="w-4 h-4" />
              <span>{isUz ? 'Barcha 39 ta Sayohatni Ko‘rish' : 'Browse All 39 Expeditions'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Article Reading Modal with Full Galleries & Photos */}
      <AnimatePresence>
        {activeArticle && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveArticle(null)}
              className="fixed inset-0 bg-slate-950/80 backdrop-blur-md"
            />

            {/* Modal Dialog */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 20 }}
              className="relative w-full max-w-3xl max-h-[90vh] bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col z-10 my-auto"
            >
              {/* Image banner */}
              <div className="relative h-60 sm:h-80 shrink-0 overflow-hidden">
                <img
                  src={activeArticle.heroImage}
                  alt={activeArticle.title}
                  onError={handleImageFallback}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

                {/* Close Button */}
                <button
                  onClick={() => setActiveArticle(null)}
                  className="absolute top-4 right-4 p-2.5 rounded-full bg-black/60 text-white hover:bg-black/80 backdrop-blur-md transition-colors cursor-pointer"
                  aria-label="Close article"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="absolute bottom-4 left-6 right-6">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-2.5 py-0.5 rounded text-[10px] font-bold uppercase bg-teal-500 text-white flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      <span>{activeArticle.country}</span>
                    </span>
                    <span className="text-xs text-slate-300">
                      {activeArticle.category} • {activeArticle.readTime}
                    </span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-white leading-tight">
                    {activeArticle.title}
                  </h2>
                </div>
              </div>

              {/* Modal Body Content */}
              <div className="p-6 sm:p-8 overflow-y-auto flex-1 space-y-6">
                {/* Author Info */}
                <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-3">
                    <img
                      src={activeArticle.author.avatar}
                      alt={activeArticle.author.name}
                      onError={(e) => { e.currentTarget.src = '/images/china_great_wall.jpg'; }}
                      className="w-11 h-11 rounded-full object-cover border-2 border-teal-500"
                    />
                    <div>
                      <div className="text-sm font-bold text-slate-900 dark:text-white">
                        {activeArticle.author.name}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        {activeArticle.author.role} • {activeArticle.publishDate}
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={handleShare}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    {copiedLink ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-teal-600" />
                        <span>{isUz ? 'Havola Nusxalandi' : 'Link Copied'}</span>
                      </>
                    ) : (
                      <>
                        <Share2 className="w-3.5 h-3.5" />
                        <span>{isUz ? 'Ulashish' : 'Share'}</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Key quote callout */}
                <div className="p-4 rounded-2xl bg-teal-50 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-800 text-teal-900 dark:text-teal-200 italic text-sm leading-relaxed flex items-start gap-3">
                  <Quote className="w-5 h-5 text-teal-600 shrink-0 mt-1" />
                  <div>&ldquo;{activeArticle.keyQuote}&rdquo;</div>
                </div>

                {/* Paragraphs with Inline Photo */}
                <div className="space-y-4 text-slate-700 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
                  {activeArticle.content.slice(0, 1).map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}

                  {/* Inline Feature Photo */}
                  {activeArticle.inlineImage && (
                    <figure className="my-6 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-md">
                      <img
                        src={activeArticle.inlineImage.url}
                        alt={activeArticle.inlineImage.caption}
                        onError={handleImageFallback}
                        className="w-full h-64 sm:h-80 object-cover"
                      />
                      <figcaption className="p-3 bg-slate-100 dark:bg-slate-800/90 text-xs text-slate-600 dark:text-slate-400 italic text-center border-t border-slate-200 dark:border-slate-700 flex items-center justify-center gap-1.5">
                        <Camera className="w-3.5 h-3.5 text-teal-500" />
                        <span>{activeArticle.inlineImage.caption}</span>
                      </figcaption>
                    </figure>
                  )}

                  {activeArticle.content.slice(1).map((p, idx) => (
                    <p key={idx + 1}>{p}</p>
                  ))}
                </div>

                {/* Photo Gallery Grid */}
                {activeArticle.galleryImages && activeArticle.galleryImages.length > 0 && (
                  <div className="pt-6 border-t border-slate-200 dark:border-slate-800 space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
                        <Camera className="w-4 h-4 text-teal-500" />
                        <span>{isUz ? 'Dala Fotogalereyasi' : isRu ? 'Фотогалерея экспедиции' : 'Field Dispatch Photo Gallery'}</span>
                      </h4>
                      <span className="text-[11px] text-slate-400">{activeArticle.galleryImages.length} {isUz ? 'ta rasm' : 'photos'}</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {activeArticle.galleryImages.map((img, i) => (
                        <div
                          key={i}
                          onClick={() => setSelectedGalleryPhoto(img)}
                          className="group relative rounded-xl overflow-hidden aspect-[4/3] bg-slate-100 dark:bg-slate-800 cursor-pointer border border-slate-200 dark:border-slate-700"
                        >
                          <img
                            src={img}
                            alt={`${activeArticle.title} ${i + 1}`}
                            onError={handleImageFallback}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                            <span className="px-2.5 py-1 rounded-lg bg-black/60 backdrop-blur-md text-[11px] font-semibold">
                              {isUz ? 'Kattalashtirish' : 'Enlarge'}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Modal Footer */}
              <div className="p-4 bg-slate-50 dark:bg-slate-800/90 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <button
                  onClick={() => setActiveArticle(null)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer"
                >
                  {isUz ? 'Yopish' : 'Close'}
                </button>

                <button
                  onClick={() => {
                    setActiveArticle(null);
                    onExploreDestinations();
                  }}
                  className="px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold shadow-md flex items-center gap-2 cursor-pointer transition-all"
                >
                  <span>
                    {isUz
                      ? `${activeArticle.country} Sayohatlarini Ko‘rish`
                      : `Explore ${activeArticle.country} Journeys`}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Fullscreen Photo Lightbox */}
      <AnimatePresence>
        {selectedGalleryPhoto && (
          <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
            <button
              onClick={() => setSelectedGalleryPhoto(null)}
              className="absolute top-6 right-6 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>
            <img
              src={selectedGalleryPhoto}
              alt="Dispatch detail"
              className="max-w-full max-h-[85vh] rounded-2xl object-contain shadow-2xl"
            />
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
