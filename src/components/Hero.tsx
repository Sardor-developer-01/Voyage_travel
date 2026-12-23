import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sparkles,
  MapPin,
  Calendar,
  Users,
  Compass,
  ArrowRight,
  ShieldCheck,
  Star,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Video,
  Layers,
} from 'lucide-react';
import { SupportedLanguage, DestinationCategory } from '../types';
import { translations } from '../i18n/translations';

interface HeroProps {
  currentLang: SupportedLanguage;
  searchDestination: string;
  setSearchDestination: (val: string) => void;
  travelWindow: string;
  setTravelWindow: (val: string) => void;
  travelersCount: string;
  setTravelersCount: (val: string) => void;
  travelStyle: DestinationCategory;
  setTravelStyle: (val: DestinationCategory) => void;
  onExecuteSearch: () => void;
  onExploreClick: () => void;
  onCustomizerClick: () => void;
}

interface TravelVideoScene {
  id: string;
  label: string;
  url: string;
  type: string;
  poster: string;
}

const VIDEO_SCENES: TravelVideoScene[] = [
  {
    id: 'oceans',
    label: 'Oceanic Expedition',
    url: 'https://vjs.zencdn.net/v/oceans.mp4',
    type: 'video/mp4',
    poster: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=2000&q=80',
  },
  {
    id: 'highlands',
    label: 'Highland Ridges',
    url: 'https://upload.wikimedia.org/wikipedia/commons/transcoded/7/71/Scottish_highlands_drone_footage.webm/Scottish_highlands_drone_footage.webm.480p.vp9.webm',
    type: 'video/webm',
    poster: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=2000&q=80',
  },
  {
    id: 'cliffs',
    label: 'Coastal Odyssey',
    url: 'https://upload.wikimedia.org/wikipedia/commons/transcoded/4/40/Oregon_Coast_Odyssey-_FPV_Drone_Captures_Stunning_Ocean_Views.webm/Oregon_Coast_Odyssey-_FPV_Drone_Captures_Stunning_Ocean_Views.webm.480p.vp9.webm',
    type: 'video/webm',
    poster: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=2000&q=80',
  },
];

export const Hero: React.FC<HeroProps> = ({
  currentLang,
  searchDestination,
  setSearchDestination,
  travelWindow,
  setTravelWindow,
  travelersCount,
  setTravelersCount,
  travelStyle,
  setTravelStyle,
  onExecuteSearch,
  onExploreClick,
  onCustomizerClick,
}) => {
  const t = translations[currentLang];
  const videoRef = useRef<HTMLVideoElement>(null);

  const [selectedScene, setSelectedScene] = useState<TravelVideoScene>(VIDEO_SCENES[0]);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const [sceneMenuOpen, setSceneMenuOpen] = useState<boolean>(false);

  // Synchronize playback with state
  useEffect(() => {
    if (videoRef.current) {
      if (isPlaying) {
        const playPromise = videoRef.current.play();
        if (playPromise !== undefined) {
          playPromise.catch(() => {
            // Autoplay policy prevented playback, set to paused
            setIsPlaying(false);
          });
        }
      } else {
        videoRef.current.pause();
      }
    }
  }, [isPlaying, selectedScene]);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play();
        setIsPlaying(true);
      }
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleSelectScene = (scene: TravelVideoScene) => {
    setSelectedScene(scene);
    setSceneMenuOpen(false);
    setIsPlaying(true);
    if (videoRef.current) {
      videoRef.current.load();
    }
  };

  const getSeasonLabel = (season: 'spring' | 'summer' | 'autumn' | 'winter') => {
    const seasonMap: Record<string, Record<SupportedLanguage, string>> = {
      spring: {
        en: 'Spring (Mar - May)',
        uz: 'Bahor (Mart - May)',
        ru: 'Весна (Март - Май)',
        es: 'Primavera (Mar - May)',
        fr: 'Printemps (Mar - Mai)',
        de: 'Frühling (Mär - Mai)',
        ja: '春季 (3-5月)',
        ar: 'الربيع (مارس - مايو)',
      },
      summer: {
        en: 'Summer (Jun - Aug)',
        uz: 'Yoz (Iyun - Avgust)',
        ru: 'Лето (Июнь - Август)',
        es: 'Verano (Jun - Ago)',
        fr: 'Été (Juin - Août)',
        de: 'Sommer (Jun - Aug)',
        ja: '夏季 (6-8月)',
        ar: 'الصيف (يونيو - أغسطس)',
      },
      autumn: {
        en: 'Autumn (Sep - Nov)',
        uz: 'Kuz (Sentabr - Noyabr)',
        ru: 'Осень (Сентябрь - Ноябрь)',
        es: 'Otoño (Sep - Nov)',
        fr: 'Automne (Sep - Nov)',
        de: 'Herbst (Sep - Nov)',
        ja: '秋季 (9-11月)',
        ar: 'الخريف (سبتمبر - نوفمبر)',
      },
      winter: {
        en: 'Winter (Dec - Feb)',
        uz: 'Qish (Dekabr - Fevral)',
        ru: 'Зима (Декабрь - Февраль)',
        es: 'Invierno (Dic - Feb)',
        fr: 'Hiver (Déc - Fév)',
        de: 'Winter (Dez - Feb)',
        ja: '冬季 (12-2月)',
        ar: 'الشتاء (ديسمبر - فبراير)',
      },
    };
    return seasonMap[season]?.[currentLang] || seasonMap[season]?.en;
  };

  const travelWindows = [
    { label: getSeasonLabel('spring'), val: 'spring' },
    { label: getSeasonLabel('summer'), val: 'summer' },
    { label: getSeasonLabel('autumn'), val: 'autumn' },
    { label: getSeasonLabel('winter'), val: 'winter' },
  ];

  return (
    <div className="relative min-h-[95vh] flex items-center justify-center pt-36 sm:pt-40 lg:pt-44 pb-20 sm:pb-24 overflow-hidden">
      {/* Background Travel Media with Ambient Lighting Overlay */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        {/* Layer 1: Ambient Travel Background Video */}
        <video
          ref={videoRef}
          key={selectedScene.url}
          autoPlay
          loop
          muted={isMuted}
          playsInline
          poster={selectedScene.poster}
          className="absolute inset-0 w-full h-full object-cover transition-opacity duration-700 filter brightness-100 dark:brightness-[0.45] scale-105"
        >
          <source src={selectedScene.url} type={selectedScene.type} />
          {/* Fallback image if video is not supported */}
          <img
            src={selectedScene.poster}
            alt="Scenic Travel Landscape"
            className="w-full h-full object-cover"
          />
        </video>

        {/* Layer 2: Dual Adaptive Lighting Overlay */}
        {/* In light mode: soft daylight translucent mist allowing crisp dark text */}
        {/* In dark mode: deep cinematic twilight allowing glowing light text */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/70 via-white/80 to-slate-50 dark:from-slate-950/85 dark:via-slate-950/80 dark:to-[#0b1120] transition-colors duration-500" />

        {/* Ambient Radial Color Accents */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-teal-500/10 dark:bg-teal-500/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-amber-500/10 dark:bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Video Controls Bar (Bottom Right Float) */}
        <div className="absolute top-28 sm:top-32 right-4 sm:right-8 z-20 flex items-center gap-1.5 p-1.5 rounded-2xl bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border border-slate-200/90 dark:border-slate-800 shadow-md">
          {/* Play / Pause Toggle */}
          <button
            id="hero-video-toggle-play"
            onClick={togglePlay}
            aria-label={isPlaying ? 'Pause background video' : 'Play background video'}
            className="p-2 rounded-xl text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            title={isPlaying ? 'Pause Video' : 'Play Video'}
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
          </button>

          {/* Mute / Unmute Toggle */}
          <button
            id="hero-video-toggle-mute"
            onClick={toggleMute}
            aria-label={isMuted ? 'Unmute video audio' : 'Mute video audio'}
            className="p-2 rounded-xl text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            title={isMuted ? 'Unmute Audio' : 'Mute Audio'}
          >
            {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />}
          </button>

          {/* Scene Selector Menu */}
          <div className="relative">
            <button
              id="hero-video-scene-menu-btn"
              onClick={() => setSceneMenuOpen(!sceneMenuOpen)}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-[11px] font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              title="Change Travel Video Scene"
            >
              <Video className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
              <span className="hidden sm:inline">{selectedScene.label}</span>
            </button>

            <AnimatePresence>
              {sceneMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 5 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 5 }}
                  className="absolute right-0 top-full mt-2 w-48 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl p-1.5 z-30"
                >
                  <div className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Travel Video Scenes
                  </div>
                  {VIDEO_SCENES.map((scene) => (
                    <button
                      key={scene.id}
                      onClick={() => handleSelectScene(scene)}
                      className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs text-left transition-colors ${
                        selectedScene.id === scene.id
                          ? 'bg-teal-50 dark:bg-teal-950/50 text-teal-700 dark:text-teal-300 font-bold'
                          : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                      }`}
                    >
                      <span>{scene.label}</span>
                      {selectedScene.id === scene.id && (
                        <span className="w-1.5 h-1.5 rounded-full bg-teal-500" />
                      )}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="text-center max-w-3xl mx-auto mb-10">
          {/* Animated Badge - Dark text in light mode, bright text in dark mode */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 dark:bg-slate-800/80 backdrop-blur-md border border-slate-200/90 dark:border-slate-700/60 text-slate-800 dark:text-slate-100 text-xs font-semibold mb-6 shadow-sm"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-500 dark:text-amber-300" />
            <span>{t.hero.badge}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-pulse" />
          </motion.div>

          {/* Staggered Main Headline - Deep dark slate in light mode, white in dark mode */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight mb-5"
          >
            {t.hero.title1}{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-700 via-emerald-600 to-teal-800 dark:from-teal-300 dark:via-emerald-200 dark:to-amber-200">
              {t.hero.titleHighlight}
            </span>{' '}
            {t.hero.title2}
          </motion.h1>

          {/* Subtitle - Crisp dark slate in light mode, soft slate in dark mode */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg text-slate-700 dark:text-slate-300 max-w-2xl mx-auto font-normal leading-relaxed mb-8"
          >
            {t.hero.subtitle}
          </motion.p>

          {/* Direct CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap items-center justify-center gap-4 mb-12"
          >
            <button
              id="hero-cta-discover"
              onClick={onExploreClick}
              className="px-6 py-3.5 rounded-xl bg-teal-600 hover:bg-teal-700 dark:bg-teal-500 dark:hover:bg-teal-600 text-white font-semibold text-sm shadow-lg shadow-teal-600/20 transition-all transform hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-2 cursor-pointer"
            >
              <span>{t.hero.exploreBtn}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              id="hero-cta-planner"
              onClick={onCustomizerClick}
              className="px-6 py-3.5 rounded-xl bg-white/90 hover:bg-white text-slate-800 border border-slate-300/90 shadow-sm dark:bg-slate-800/80 dark:hover:bg-slate-700/80 dark:text-white dark:border-slate-700 backdrop-blur-md font-semibold text-sm transition-all transform hover:-translate-y-0.5 cursor-pointer"
            >
              <span>{t.hero.plannerBtn}</span>
            </button>
          </motion.div>
        </div>

        {/* Integrated Floating Interactive Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="max-w-5xl mx-auto rounded-2xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl p-4 sm:p-5 shadow-2xl shadow-slate-900/10 dark:shadow-black/50 border border-slate-200/90 dark:border-slate-800"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Field 1: Destination input */}
            <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700/60 focus-within:ring-2 focus-within:ring-teal-500 transition-all">
              <label
                htmlFor="search-destination-input"
                className="block text-[11px] font-bold text-slate-700 dark:text-slate-400 uppercase tracking-wider mb-1"
              >
                {t.search.whereLabel}
              </label>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
                <input
                  id="search-destination-input"
                  type="text"
                  value={searchDestination}
                  onChange={(e) => setSearchDestination(e.target.value)}
                  placeholder={t.search.wherePlaceholder}
                  className="w-full bg-transparent text-sm font-semibold text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none"
                />
              </div>
            </div>

            {/* Field 2: Dates / Season */}
            <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700/60 focus-within:ring-2 focus-within:ring-teal-500 transition-all">
              <label
                htmlFor="search-season-select"
                className="block text-[11px] font-bold text-slate-700 dark:text-slate-400 uppercase tracking-wider mb-1"
              >
                {t.search.datesLabel}
              </label>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
                <select
                  id="search-season-select"
                  value={travelWindow}
                  onChange={(e) => setTravelWindow(e.target.value)}
                  className="w-full bg-transparent text-sm font-semibold text-slate-900 dark:text-white focus:outline-none cursor-pointer"
                >
                  <option value="" className="text-slate-900 dark:bg-slate-800 dark:text-white">
                    {t.search.datesPlaceholder}
                  </option>
                  {travelWindows.map((tw) => (
                    <option
                      key={tw.val}
                      value={tw.val}
                      className="text-slate-900 dark:bg-slate-800 dark:text-white"
                    >
                      {tw.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Field 3: Travelers Count */}
            <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700/60 focus-within:ring-2 focus-within:ring-teal-500 transition-all">
              <label
                htmlFor="search-travelers-select"
                className="block text-[11px] font-bold text-slate-700 dark:text-slate-400 uppercase tracking-wider mb-1"
              >
                {t.search.travelersLabel}
              </label>
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
                <select
                  id="search-travelers-select"
                  value={travelersCount}
                  onChange={(e) => setTravelersCount(e.target.value)}
                  className="w-full bg-transparent text-sm font-semibold text-slate-900 dark:text-white focus:outline-none cursor-pointer"
                >
                  <option value="1" className="text-slate-900 dark:bg-slate-800 dark:text-white">
                    {t.search.travelerSingle}
                  </option>
                  <option value="2" className="text-slate-900 dark:bg-slate-800 dark:text-white">
                    {t.search.travelerCouple}
                  </option>
                  <option value="group" className="text-slate-900 dark:bg-slate-800 dark:text-white">
                    {t.search.travelerGroup}
                  </option>
                </select>
              </div>
            </div>

            {/* Field 4: Search Button & Style */}
            <div className="flex flex-col justify-end">
              <button
                id="search-submit-btn"
                onClick={onExecuteSearch}
                className="w-full py-3 px-4 rounded-xl bg-teal-600 hover:bg-teal-700 dark:bg-teal-500 dark:hover:bg-teal-600 text-white font-semibold text-sm shadow-md shadow-teal-600/20 flex items-center justify-center gap-2 transition-all transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
              >
                <Compass className="w-4 h-4" />
                <span>{t.search.searchButton}</span>
              </button>
            </div>
          </div>

          {/* Popular Search Quick Tags */}
          <div className="mt-3.5 pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">Popular:</span>
            {t.search.quickTags.map((tag, idx) => (
              <button
                key={idx}
                id={`hero-tag-${idx}`}
                onClick={() => {
                  setSearchDestination(tag);
                  onExecuteSearch();
                }}
                className="px-2.5 py-1 rounded-full text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-teal-50 hover:text-teal-700 dark:hover:bg-teal-950/40 dark:hover:text-teal-300 border border-slate-200/60 dark:border-slate-700/60 transition-colors cursor-pointer"
              >
                {tag}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Floating Verified Travel Stats with dark text in light mode */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto"
        >
          <div className="flex items-center gap-3.5 p-3.5 rounded-xl bg-white/90 dark:bg-slate-900/80 backdrop-blur-md border border-slate-200/80 dark:border-slate-800/80 shadow-sm">
            <div className="w-10 h-10 rounded-lg bg-teal-500/15 dark:bg-teal-500/20 text-teal-700 dark:text-teal-400 flex items-center justify-center shrink-0">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <div className="text-lg font-black text-slate-900 dark:text-white">
                {t.hero.stat1Number}
              </div>
              <div className="text-xs font-medium text-slate-600 dark:text-slate-400">
                {t.hero.stat1Label}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3.5 p-3.5 rounded-xl bg-white/90 dark:bg-slate-900/80 backdrop-blur-md border border-slate-200/80 dark:border-slate-800/80 shadow-sm">
            <div className="w-10 h-10 rounded-lg bg-amber-500/15 dark:bg-amber-500/20 text-amber-700 dark:text-amber-400 flex items-center justify-center shrink-0">
              <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
            </div>
            <div>
              <div className="text-lg font-black text-slate-900 dark:text-white">
                {t.hero.stat2Number}
              </div>
              <div className="text-xs font-medium text-slate-600 dark:text-slate-400">
                {t.hero.stat2Label}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3.5 p-3.5 rounded-xl bg-white/90 dark:bg-slate-900/80 backdrop-blur-md border border-slate-200/80 dark:border-slate-800/80 shadow-sm">
            <div className="w-10 h-10 rounded-lg bg-teal-500/15 dark:bg-teal-500/20 text-teal-700 dark:text-teal-400 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="text-lg font-black text-slate-900 dark:text-white">
                {t.hero.stat3Number}
              </div>
              <div className="text-xs font-medium text-slate-600 dark:text-slate-400">
                {t.hero.stat3Label}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
