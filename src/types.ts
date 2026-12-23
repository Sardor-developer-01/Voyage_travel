export type SupportedLanguage = 'en' | 'es' | 'fr' | 'ja' | 'de' | 'ar' | 'uz' | 'ru';

export type SupportedCurrency = 'USD' | 'EUR' | 'JPY' | 'GBP';

export type ThemeMode = 'light' | 'dark';

export type AppPage = 'home' | 'destinations' | 'planner' | 'stories' | 'about' | 'saved' | 'admin';

export type DestinationRegion =
  | 'all'
  | 'Europe'
  | 'Asia'
  | 'Africa'
  | 'Americas'
  | 'Oceania';

export type DestinationCategory =
  | 'all'
  | 'beach'
  | 'mountain'
  | 'cultural'
  | 'arctic'
  | 'adventure'
  | 'luxury';

export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
  activities: string[];
}

export interface Destination {
  id: string;
  name: string;
  country: string;
  region: 'Europe' | 'Asia' | 'Africa' | 'Americas' | 'Oceania';
  category: DestinationCategory;
  pricePerPerson: number; // in base USD
  durationDays: number;
  rating: number;
  reviewCount: number;
  heroImage: string;
  gallery: string[];
  tagline: string;
  overview: string;
  highlights: string[];
  itinerary: ItineraryDay[];
  weatherTemp: string;
  weatherCondition: string;
  bestSeason: string;
  groupSize: string;
  difficulty: 'Relaxed' | 'Moderate' | 'Challenging';
  featured?: boolean;
}

export interface TravelerReview {
  id: string;
  author: string;
  location: string;
  avatar: string;
  rating: number;
  date: string;
  tripTitle: string;
  comment: string;
  photos?: string[];
}

export interface Experience {
  id: string;
  title: string;
  category: string;
  image: string;
  description: string;
  duration: string;
  badge: string;
}

export interface BookingFormState {
  destinationId: string;
  travelerName: string;
  email: string;
  travelersCount: number;
  startDate: string;
  specialRequests: string;
  selectedPackage: 'Standard' | 'Premium' | 'VIP';
}

export type BookingStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled';

export interface BookingRecord {
  id: string;
  destinationId: string;
  destinationName: string;
  customerName: string;
  customerEmail: string;
  customerPhone?: string;
  travelDate: string;
  guestsCount: number;
  tier: 'STANDARD' | 'PREMIUM' | 'VIP';
  totalPrice: number;
  currency: SupportedCurrency;
  status: BookingStatus;
  specialRequests?: string;
  createdAt: string;
}

export interface ContactInquiry {
  id: string;
  name: string;
  email: string;
  message: string;
  status: 'new' | 'replied' | 'archived';
  createdAt: string;
}

export interface SubscriberRecord {
  id: string;
  email: string;
  source?: string;
  createdAt: string;
}

export interface DashboardStats {
  totalDestinations: number;
  totalBookings: number;
  pendingBookings: number;
  confirmedBookings: number;
  totalRevenue: number;
  totalInquiries: number;
  totalSubscribers: number;
}

