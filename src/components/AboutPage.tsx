import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Compass,
  ShieldCheck,
  Award,
  Users,
  Heart,
  Send,
  CheckCircle2,
  Phone,
  Mail,
  MapPin,
  Clock,
  Sparkles,
  Camera,
  Check,
  ArrowRight,
  Leaf,
  Globe2,
} from 'lucide-react';
import { SupportedLanguage } from '../types';
import { translations } from '../i18n/translations';
import { BrandLogo } from './BrandLogo';
import { createInquiry } from '../services/api';

interface AboutPageProps {
  currentLang: SupportedLanguage;
  onNavigateHome: () => void;
  onExploreDestinations: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({
  currentLang,
  onNavigateHome,
  onExploreDestinations,
}) => {
  const t = translations[currentLang];

  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formMessage, setFormMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [activePhotoModal, setActivePhotoModal] = useState<{ url: string; title: string; location: string } | null>(null);

  const isUz = currentLang === 'uz';
  const isRu = currentLang === 'ru';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formName && formEmail) {
      try {
        await createInquiry({
          name: formName.trim(),
          email: formEmail.trim(),
          message: formMessage.trim() || 'General inquiry regarding bespoke luxury expedition planning.',
        });
      } catch (err) {
        console.warn('Inquiry api error:', err);
      }
      setSubmitted(true);
      setFormName('');
      setFormEmail('');
      setFormMessage('');
      setTimeout(() => setSubmitted(false), 6000);
    }
  };

  const handleImageFallback = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    e.currentTarget.src = '/images/china_great_wall.jpg';
  };

  const guarantees = [
    {
      icon: Users,
      title: isUz ? 'Kichik & Yopiq Guruhlar' : isRu ? 'Камерные группы' : 'Strictly Intimate Groups',
      badge: isUz ? 'Maksimal 6–8 kishi' : isRu ? 'Макс. 6–8 гостей' : 'Max 6–8 Voyagers',
      desc: isUz
        ? 'Hech qachon gavjum avtobuslar yoki olomon bo‘lmaydi. Guruhli sayohatlar 6-8 nafar, shaxsiy safarlar esa 1-4 nafar sayohatchiga mo‘ljallangan.'
        : isRu
        ? 'Никаких туристических автобусов. Группы строго ограничены до 6–8 человек, а индивидуальные поездки создаются для 1–4 гостей.'
        : 'Never tour buses or rigid crowds. Group departures are strictly capped at 6 to 8 travelers, while private bespoke itineraries are tailored for 1 to 4 guests.',
      image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80',
    },
    {
      icon: Award,
      title: isUz ? 'Mahalliy Madaniyat Sohiblari' : isRu ? 'Коренные проводники' : 'Native Culture Bearers',
      badge: isUz ? 'Mahalliy Ustozlar' : isRu ? 'Хранители традиций' : 'Elders & Scholars',
      desc: isUz
        ? 'Har bir ekspeditsiya mahalliy oqsoqollar, glatsiolog olimlar va tarixchilar hamrohligida o‘tkazilib, oddiy sayyohlarga yopiq bo‘lgan maskanlarni ochadi.'
        : isRu
        ? 'Каждую экспедицию ведут старейшины, учёные-гляциологи или историки, открывающие доступ к сокровенным местам.'
        : 'Every expedition is led by indigenous elders, certified glaciologists, or scholarly historians who open doors closed to standard travelers.',
      image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80',
    },
    {
      icon: ShieldCheck,
      title: isUz ? '150% Ekologik Ijobiy' : isRu ? '150% Климатический позитив' : '150% Climate Positive',
      badge: isUz ? 'Gold Standard' : isRu ? 'Сертификация B-Corp' : 'Verified Offsets',
      desc: isUz
        ? 'Bosib o‘tilgan har bir kilometr (parvoz, yo‘l yoki dengiz) 150% hisoblanadi va o‘rmonlarni qayta tiklash hamda yashil energiya loyihalari orqali qoplanadi.'
        : isRu
        ? 'Каждый километр перелётов и поездок нейтрализуется на 150% благодаря сертифицированным проектам лесовосстановления.'
        : 'Every kilometer flown, driven, or sailed is verified and 150% neutralized via Gold Standard reforestation and community clean energy initiatives.',
      image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=800&q=80',
    },
    {
      icon: Clock,
      title: isUz ? '24/7 Shaxsiy Konsyerj' : isRu ? 'Консьерж 24/7' : '24/7 Bespoke Concierge',
      badge: isUz ? 'To‘liq G‘amxo‘rlik' : isRu ? 'Индивидуально' : 'Dedicated Director',
      desc: isUz
        ? 'Safar boshlanishidan to uyga qaytguningizcha, shaxsiy konsyerj barcha transferlar, bronlar va maxsus so‘rovlaringizni mukammal darajada nazorat qiladi.'
        : isRu
        ? 'С момента подготовки до возвращения домой персональный директор экспедиции обеспечивает безупречный сервис и покой.'
        : 'From before departure until your return home, your dedicated voyage director ensures effortless transfers, private table bookings, and peace of mind.',
      image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80',
    },
  ];

  const guides = [
    {
      name: 'Kenji Takahashi',
      country: isUz ? 'Yaponiya' : 'Japan',
      role: isUz ? 'Kioto Madaniyati Tarixchisi' : 'Kyoto Cultural Historian & Tea Master',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
      bgImage: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80',
      bio: isUz
        ? 'Estetika fanlari professori; Kiotoning yopiq Zen ibodatxonalari va Nakasendo qadimiy yo‘lini chuqur o‘rganadi.'
        : 'Former university professor of Japanese aesthetics; guides private explorations of Zen monasteries and the Nakasendo trail.',
    },
    {
      name: 'Dr. Joseph Ole Mboya',
      country: isUz ? 'Tanzaniya' : 'Tanzania',
      role: isUz ? 'Yovvoyi Tabiat Ekologi & Maasai Oqsoqoli' : 'Senior Wildlife Ecologist & Maasai Elder',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
      bgImage: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=800&q=80',
      bio: isUz
        ? 'Serengeti va Ngorongoroda 22 yildan ortiq yovvoyi tabiat migratsiyasini o‘rganuvchi Tanzaniya Milliy bog‘lari eksperti.'
        : 'Over 22 years tracking predator-prey dynamics across the Serengeti and Ngorongoro ecosystems; advisor to the Wildlife Authority.',
    },
    {
      name: 'Astrid Solheim',
      country: isUz ? 'Norvegiya' : 'Norway',
      role: isUz ? 'Qutb Gidi & Glatsiolog' : 'Polar Guide & Glaciologist',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
      bgImage: 'https://images.unsplash.com/photo-1507272931001-fc06c17e4f43?auto=format&fit=crop&w=800&q=80',
      bio: isUz
        ? 'Arktika omon qolish bo‘yicha mutaxassis va astronomiya fotosuratchisi; Lofoten va Shpitsbergen bo‘ylab ekspeditsiyalarni boshqaradi.'
        : 'Arctic survival specialist and astronomical photographer leading midnight sun treks and aurora vigils in Lofoten and Svalbard.',
    },
    {
      name: 'Dr. Tariq El-Masri',
      country: isUz ? 'Misr' : 'Egypt',
      role: isUz ? 'Bosh Misrshunos & Arxeolog' : 'Chief Egyptologist & Field Excavator',
      avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=300&q=80',
      bgImage: 'https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?auto=format&fit=crop&w=800&q=80',
      bio: isUz
        ? 'Shohlar vodiysidagi qazilma ishlarini boshqargan; Nil bo‘yidagi qadimiy ibodatxonalarga eksklyuziv ilmiy ruxsatnoma taqdim etadi.'
        : 'Directed archaeological digs in the Valley of the Kings; provides exclusive scholarly access to royal tombs and private Nile Dahabiyas.',
    },
  ];

  const momentsPhotos = [
    {
      url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80',
      title: isUz ? 'Alp Cho‘qqilarida Tonggi Nur' : 'Matterhorn Dawn Alpine Camp',
      location: 'Valais, Switzerland',
    },
    {
      url: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=800&q=80',
      title: isUz ? 'Kiotodagi Qadimiy Bambuk Yo‘li' : 'Kyoto Ancient Bamboo Trail',
      location: 'Kyoto, Japan',
    },
    {
      url: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80',
      title: isUz ? 'Amalfi Sohili Maxsus Qayiqda' : 'Amalfi Secret Coves by Wooden Gozzo',
      location: 'Positano & Capri, Italy',
    },
    {
      url: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=800&q=80',
      title: isUz ? 'Erg Chebbi Qum Barxanlari' : 'Sahara Dunes of Erg Chebbi',
      location: 'Merzouga, Morocco',
    },
    {
      url: 'https://images.unsplash.com/photo-1507272931001-fc06c17e4f43?auto=format&fit=crop&w=800&q=80',
      title: isUz ? 'Lofoten Qutb Yog‘dusi Panohi' : 'Arctic Lofoten Aurora Sanctuary',
      location: 'Reine, Norway',
    },
    {
      url: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80',
      title: isUz ? 'Kappadokiya Tonggi Havosi' : 'Cappadocia Dawn Flight',
      location: 'Göreme, Turkey',
    },
  ];

  return (
    <div className="pt-32 sm:pt-36 pb-20 min-h-screen bg-slate-50 dark:bg-[#0b1120] transition-colors duration-300">
      {/* 1. HERO SECTION WITH RICH VISUAL COLLAGE */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-6">
          <button onClick={onNavigateHome} className="hover:text-teal-600 dark:hover:text-teal-400 transition-colors">
            {t.nav.home}
          </button>
          <span>/</span>
          <span className="text-teal-600 dark:text-teal-400 font-semibold">
            {isUz ? 'Biz Haqimizda & Falsafamiz' : isRu ? 'О компании и принципах' : 'Our Story & Distinction'}
          </span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Text */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-3">
              <BrandLogo size="md" variant="standalone" />
              <span className="px-3 py-1 rounded-full bg-teal-50 dark:bg-teal-950/80 border border-teal-200 dark:border-teal-800 text-teal-700 dark:text-teal-300 text-xs font-semibold">
                {isUz ? '2018-yildan buyon' : 'Established 2018'}
              </span>
            </div>

            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-700 dark:text-teal-300 text-xs font-semibold">
              <Compass className="w-3.5 h-3.5 text-teal-500" />
              <span>{isUz ? 'Voyage Falsafasi' : 'The Voyage Philosophy'}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
              {isUz
                ? 'Qalb va Maqsad Bilan Yaratilgan Noyob Sayohatlar'
                : isRu
                ? 'Путешествия со смыслом, душой и бережным отношением'
                : 'Crafting Extraordinary Journeys with Soul and Purpose'}
            </h1>

            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {isUz
                ? 'Biz sayohat inson qalbini boyitishi va mahalliy aholi madaniyatini saqlashga xizmat qilishi kerak degan e’tiqodga tayanamiz. Oddiy sayyohlar to‘dasi o‘rniga shaxsiy maskanlar, chuqur madaniy muloqot va qo‘l tegmagan tabiat go‘zalligini taklif etamiz.'
                : isRu
                ? 'Мы верим, что путешествия должны наполнять душу и сохранять природу. Вместо массового туризма мы выбираем уединённые святилища, подлинную культуру и нетронутую природу.'
                : 'Founded on the conviction that travel should be restorative for the voyager and regenerative for the host community. We eschew tourist crowds in favor of private sanctuaries, deep cultural immersion, and untouched wilderness.'}
            </p>

            <div className="grid grid-cols-3 gap-4 pt-2 border-t border-slate-200 dark:border-slate-800">
              <div>
                <span className="block text-xl sm:text-2xl font-black text-teal-600 dark:text-teal-400">14,200+</span>
                <span className="text-[11px] text-slate-500">{isUz ? 'Mamnun Sayohatchi' : 'Mindful Voyagers'}</span>
              </div>
              <div>
                <span className="block text-xl sm:text-2xl font-black text-teal-600 dark:text-teal-400">39</span>
                <span className="text-[11px] text-slate-500">{isUz ? 'Saralangan Mintaqa' : 'Curated Regions'}</span>
              </div>
              <div>
                <span className="block text-xl sm:text-2xl font-black text-teal-600 dark:text-teal-400">100%</span>
                <span className="text-[11px] text-slate-500">{isUz ? 'Kafolatlangan Sifat' : 'Carbon Neutral'}</span>
              </div>
            </div>
          </div>

          {/* Right Visual Collage */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Primary Large Image */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white dark:border-slate-800 aspect-[4/3]">
                <img
                  src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1000&q=80"
                  alt="Voyage expedition landscape"
                  onError={handleImageFallback}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="px-2.5 py-1 rounded-md bg-teal-500 text-[10px] font-bold uppercase tracking-wider">
                    {isUz ? 'Noyob Tabiat' : 'Sanctuary Preserves'}
                  </span>
                  <div className="text-sm font-bold mt-1">Yosemite High Sierra & Pristine Valleys</div>
                </div>
              </div>

              {/* Floating Companion Card 1 (Bottom Left) */}
              <div className="absolute -bottom-6 -left-6 sm:-left-8 w-44 sm:w-52 rounded-2xl overflow-hidden shadow-xl border-2 border-white dark:border-slate-700 bg-slate-900 hidden sm:block">
                <img
                  src="https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=600&q=80"
                  alt="Kyoto Zen Garden"
                  onError={handleImageFallback}
                  className="w-full h-24 object-cover"
                />
                <div className="p-2.5 text-white">
                  <div className="text-[11px] font-bold">Kyoto Zen Sanctuaries</div>
                  <div className="text-[10px] text-teal-400">Private Temple Access</div>
                </div>
              </div>

              {/* Floating Companion Card 2 (Top Right) */}
              <div className="absolute -top-6 -right-6 sm:-right-8 w-44 sm:w-48 rounded-2xl overflow-hidden shadow-xl border-2 border-white dark:border-slate-700 bg-slate-900 hidden sm:block">
                <img
                  src="https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=600&q=80"
                  alt="Serengeti Safari"
                  onError={handleImageFallback}
                  className="w-full h-20 object-cover"
                />
                <div className="p-2 text-white">
                  <div className="text-[10px] font-bold">Serengeti Plains</div>
                  <div className="text-[9px] text-teal-400">Maasai Led Treks</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. THE FOUR VOYAGE GUARANTEES WITH RICH HD PHOTOS */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800 text-teal-700 dark:text-teal-300 text-xs font-semibold mb-2">
            <Award className="w-3.5 h-3.5" />
            <span>{isUz ? 'Bizning Qat’iy Standartlarimiz' : 'Voyage Signature Guarantees'}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {isUz ? 'Voyage’ning 4 Ta Asosiy Kafolati' : isRu ? 'Четыре гарантии Voyage' : 'The Four Voyage Guarantees'}
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            {isUz
              ? 'Har bir sayohatimiz ushbu to‘rtta ustuvor tamoyil asosida tayyorlanadi va amalga oshiriladi.'
              : 'Every journey is designed with meticulous attention to privacy, sustainability, and authenticity.'}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {guarantees.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="group rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-sm hover:shadow-xl hover:border-teal-500/50 transition-all duration-300 overflow-hidden flex flex-col"
              >
                {/* Photo Header */}
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-slate-800">
                  <img
                    src={item.image}
                    alt={item.title}
                    onError={handleImageFallback}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                  <span className="absolute top-3 right-3 px-2.5 py-1 rounded-md text-[10px] font-bold bg-slate-950/80 text-teal-300 backdrop-blur-xs border border-teal-500/30">
                    {item.badge}
                  </span>
                  <div className="absolute bottom-3 left-3 w-9 h-9 rounded-xl bg-teal-500 text-white flex items-center justify-center shadow-md">
                    <Icon className="w-5 h-5" />
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2 group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. MEET OUR EXPEDITION DIRECTORS WITH REGIONAL PHOTO CARDS */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 pb-4 border-b border-slate-200 dark:border-slate-800">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400 mb-1">
              <Users className="w-4 h-4" />
              <span>{isUz ? 'Tajribali Yetakchilar' : 'Field Specialists'}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {isUz ? 'Bizning Ekspeditsiya Rahbarlarimiz' : isRu ? 'Руководители экспедиций' : 'Meet Our Expedition Directors'}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-md">
            {isUz
              ? 'Dunyo miqyosidagi olimlar, tadqiqotchilar va o‘z yurtining qadimiy an’analarini mukammal biluvchi mahalliy vakillar.'
              : 'Scholars, naturalists, and local elders who turn every journey into an unforgettable awakening.'}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {guides.map((g, idx) => (
            <div
              key={idx}
              className="group rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl hover:border-teal-500/40 transition-all duration-300 overflow-hidden flex flex-col"
            >
              {/* Regional Scenic Backdrop */}
              <div className="relative h-28 overflow-hidden bg-slate-800">
                <img
                  src={g.bgImage}
                  alt={`${g.country} landscape`}
                  onError={handleImageFallback}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent" />
                <span className="absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-black/60 text-white backdrop-blur-md">
                  {g.country}
                </span>
              </div>

              {/* Guide Portrait & Body */}
              <div className="p-5 pt-0 flex-1 flex flex-col items-center text-center -mt-12 relative z-10">
                <img
                  src={g.avatar}
                  alt={g.name}
                  onError={(e) => { e.currentTarget.src = '/images/china_great_wall.jpg'; }}
                  className="w-20 h-20 rounded-full object-cover border-4 border-white dark:border-slate-900 shadow-lg mb-3"
                />
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  {g.name}
                </h3>
                <div className="text-[11px] text-teal-600 dark:text-teal-400 font-semibold mb-2 leading-snug">
                  {g.role}
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  {g.bio}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 4. THE 10% CONSERVATION FUND WITH PROJECT PHOTOS */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="relative rounded-3xl overflow-hidden bg-slate-900 text-white border border-slate-800 p-8 sm:p-12">
          {/* Background image overlay */}
          <div
            className="absolute inset-0 bg-cover bg-center opacity-15"
            style={{ backgroundImage: `url('https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1400&q=80')` }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/95 to-slate-900/90" />

          <div className="relative z-10">
            <div className="max-w-2xl mb-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 text-xs font-bold uppercase tracking-wider mb-3 border border-rose-500/30">
                <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-400" />
                <span>{isUz ? '10% Maxsus Jamg‘arma' : 'The 10% Conservation Fund'}</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-3">
                {isUz
                  ? 'Mahalliy Jamoalar va Tabiatga To‘g‘ridan-to‘g‘ri Yordam'
                  : isRu
                  ? 'Прямая поддержка местных сообществ и природы'
                  : 'Direct Benefit to Indigenous Communities & Ecology'}
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {isUz
                  ? 'Har bir sayohat narxidan olingan sof foydaning majburiy 10 foizi to‘g‘ridan-to‘g‘ri joylardagi ekologik va madaniy muhofaza fondlariga yo‘naltiriladi.'
                  : isRu
                  ? 'Обязательные 10% прибыли от каждой поездки перечисляются в целевые фонды охраны природы и поддержки коренных народов.'
                  : 'A mandatory 10% of net proceeds from every journey is placed into our community escrow fund, supporting verified local conservation programs.'}
              </p>
            </div>

            {/* 3 Dedicated Project Cards with Photos */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-2">
              <div className="rounded-2xl overflow-hidden bg-slate-800/80 border border-slate-700/80">
                <img
                  src="https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=600&q=80"
                  alt="Maasai rangers in Serengeti"
                  onError={handleImageFallback}
                  className="w-full h-32 object-cover"
                />
                <div className="p-4">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-teal-400 block mb-1">Tanzania</span>
                  <h4 className="text-xs font-bold text-white mb-1">Maasai Wildlife Rangers</h4>
                  <p className="text-[11px] text-slate-400 leading-relaxed">
                    {isUz ? 'Brakyonerlikka qarshi qo‘riqchi patrollarini moliyalashtirish.' : 'Anti-poaching ranger training & solar-powered field equipment.'}
                  </p>
                </div>
              </div>

              <div className="rounded-2xl overflow-hidden bg-slate-800/80 border border-slate-700/80">
                <img
                  src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=600&q=80"
                  alt="Andean weaving heritage"
                  onError={handleImageFallback}
                  className="w-full h-32 object-cover"
                />
                <div className="p-4">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-teal-400 block mb-1">Peru</span>
                  <h4 className="text-xs font-bold text-white mb-1">Quechua Weaving Escrow</h4>
                  <p className="text-[11px] text-slate-400 leading-relaxed">
                    {isUz ? 'Qadimiy Inka to‘quvchilik san’atini asrab-avaylash maktabi.' : 'Fair-trade alpine wool looms & natural dye heritage workshops.'}
                  </p>
                </div>
              </div>

              <div className="rounded-2xl overflow-hidden bg-slate-800/80 border border-slate-700/80">
                <img
                  src="https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=600&q=80"
                  alt="Japanese wooden preservation"
                  onError={handleImageFallback}
                  className="w-full h-32 object-cover"
                />
                <div className="p-4">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-teal-400 block mb-1">Japan</span>
                  <h4 className="text-xs font-bold text-white mb-1">Edo Timber Guilds</h4>
                  <p className="text-[11px] text-slate-400 leading-relaxed">
                    {isUz ? 'Tsumago va Magome post shaharchalari yog‘och me’morchiligi.' : 'Preserving 400-year-old wooden cypress post towns on the Nakasendo.'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 5. BRAND NEW "MOMENTS FROM THE TRAIL" PHOTO GALLERY */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 pb-4 border-b border-slate-200 dark:border-slate-800">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400 mb-1">
              <Camera className="w-4 h-4" />
              <span>{isUz ? 'Haqiqiy Lavhalar' : 'Moments of Wonder'}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {isUz ? 'Sayohatlardan Jonli Fotogalereya' : isRu ? 'Живая фотогалерея экспедиций' : 'Visual Dispatches from the Field'}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            {isUz ? 'Bizning sayohatchilarimiz guvoh bo‘lgan unutilmas daqiqalar.' : 'Unstaged, raw moments captured during our worldwide expeditions.'}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {momentsPhotos.map((photo, i) => (
            <div
              key={i}
              onClick={() => setActivePhotoModal(photo)}
              className="group relative rounded-3xl overflow-hidden aspect-[4/3] bg-slate-900 cursor-pointer shadow-md hover:shadow-2xl transition-all duration-500"
            >
              <img
                src={photo.url}
                alt={photo.title}
                onError={handleImageFallback}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="text-[10px] uppercase tracking-wider text-teal-400 font-semibold block mb-0.5">
                  {photo.location}
                </span>
                <h4 className="text-sm font-bold leading-snug">
                  {photo.title}
                </h4>
              </div>

              <div className="absolute top-3 right-3 px-2 py-1 rounded-lg bg-black/50 backdrop-blur-md text-[10px] text-white opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                <Camera className="w-3 h-3 text-teal-400" />
                <span>{isUz ? 'Kattalashtirish' : 'View'}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 6. SPEAK WITH A VOYAGE CURATOR WITH DESK VISUAL */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Info side with Curator photo card */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400 mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{isUz ? 'Shaxsiy Maslahat' : 'Concierge Desk'}</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-3">
                {isUz ? 'Voyage Kuratori Bilan Bog‘laning' : isRu ? 'Свяжитесь с куратором Voyage' : 'Speak with a Voyage Curator'}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {isUz
                  ? 'Muayyan marshrut tanlagan bo‘lsangiz yoki maxsus shaxsiy safar loyihalashtirmoqchi bo‘lsangiz, bizning tajribali mutaxassislarimiz doimo xizmatingizda.'
                  : 'Whether you have a specific destination in mind or wish to design a multi-country private expedition, our regional curators are at your service.'}
              </p>
            </div>

            {/* Curator Visual Card */}
            <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm flex items-center gap-4">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80"
                alt="Expedition curator"
                className="w-16 h-16 rounded-2xl object-cover border-2 border-teal-500 shadow-sm shrink-0"
              />
              <div>
                <div className="text-xs font-bold text-slate-900 dark:text-white">
                  {isUz ? 'Ekspeditsiya Boshqarmasi' : 'Private Expeditions Directorate'}
                </div>
                <div className="text-[11px] text-teal-600 dark:text-teal-400 mt-0.5">
                  {isUz ? 'O‘rtacha javob vaqti: 2 soat' : 'Average Response: Within 2 hours'}
                </div>
                <div className="text-[11px] text-slate-500 mt-1">
                  Geneva • Kyoto • Nairobi • Tashkent
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 text-xs">
              <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                <Mail className="w-4 h-4 text-teal-500" />
                <span>curator@voyage.luxury</span>
              </div>
              <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                <Phone className="w-4 h-4 text-teal-500" />
                <span>+1 (800) 869-2431</span>
              </div>
            </div>
          </div>

          {/* Form side */}
          <div className="lg:col-span-6">
            <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl">
              {submitted ? (
                <div className="p-6 rounded-2xl bg-teal-50 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-800 text-teal-900 dark:text-teal-200 text-center space-y-2">
                  <CheckCircle2 className="w-8 h-8 text-teal-600 dark:text-teal-400 mx-auto" />
                  <h4 className="font-bold text-sm">
                    {isUz ? 'So‘rovingiz Qabul Qilindi!' : 'Inquiry Dispatched Successfully!'}
                  </h4>
                  <p className="text-xs text-teal-800 dark:text-teal-300">
                    {isUz
                      ? 'Voyage kuratorimiz 24 soat ichida shaxsan siz bilan bog‘lanadi.'
                      : 'A regional expedition director will connect with you within 24 business hours.'}
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h4 className="text-base font-bold text-slate-900 dark:text-white mb-2">
                    {isUz ? 'Konsyerj So‘rovi Yuborish' : 'Submit a Curator Inquiry'}
                  </h4>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      {isUz ? 'Ismingiz *' : 'Your Name *'}
                    </label>
                    <input
                      type="text"
                      required
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      placeholder={isUz ? 'Masalan: Sardor Ro‘ziyev' : 'e.g., Alexander Wright'}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      {isUz ? 'Elektron Pochta *' : 'Email Address *'}
                    </label>
                    <input
                      type="email"
                      required
                      value={formEmail}
                      onChange={(e) => setFormEmail(e.target.value)}
                      placeholder="alexander@domain.com"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      {isUz ? 'Sayohat Istaklaringiz' : 'Expedition Aspirations'}
                    </label>
                    <textarea
                      rows={3}
                      value={formMessage}
                      onChange={(e) => setFormMessage(e.target.value)}
                      placeholder={
                        isUz
                          ? 'Qaysi mamlakat, fasl yoki maxsus tajribaga qiziqasiz?'
                          : 'Mention desired regions, travel window, party size, or specific cultural interests...'
                      }
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{isUz ? 'So‘rovni Yuborish' : 'Connect with Curator'}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox for Gallery Photo */}
      <AnimatePresence>
        {activePhotoModal && (
          <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
            <div className="relative max-w-4xl w-full">
              <button
                onClick={() => setActivePhotoModal(null)}
                className="absolute -top-12 right-0 p-2.5 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
              >
                &times;
              </button>
              <img
                src={activePhotoModal.url}
                alt={activePhotoModal.title}
                onError={handleImageFallback}
                className="w-full max-h-[80vh] rounded-3xl object-contain shadow-2xl"
              />
              <div className="mt-3 text-center text-white">
                <div className="text-sm font-bold">{activePhotoModal.title}</div>
                <div className="text-xs text-teal-400">{activePhotoModal.location}</div>
              </div>
            </div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
