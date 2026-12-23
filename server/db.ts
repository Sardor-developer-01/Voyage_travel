import fs from 'fs';
import path from 'path';
import {
  INITIAL_DESTINATIONS,
  INITIAL_BOOKINGS,
  INITIAL_INQUIRIES,
  INITIAL_SUBSCRIBERS,
  DestinationSeed,
} from './seedData';

export interface Booking {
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
  currency: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  specialRequests?: string;
  createdAt: string;
}

export interface Inquiry {
  id: string;
  name: string;
  email: string;
  message: string;
  status: 'new' | 'replied' | 'archived';
  createdAt: string;
}

export interface Subscriber {
  id: string;
  email: string;
  source?: string;
  createdAt: string;
}

export interface DatabaseSchema {
  destinations: DestinationSeed[];
  bookings: Booking[];
  inquiries: Inquiry[];
  subscribers: Subscriber[];
}

const DATA_DIR = path.join(process.cwd(), 'data');
const DB_FILE = path.join(DATA_DIR, 'voyage_db.json');

class DatabaseStore {
  private data: DatabaseSchema;

  constructor() {
    this.data = {
      destinations: INITIAL_DESTINATIONS,
      bookings: INITIAL_BOOKINGS as Booking[],
      inquiries: INITIAL_INQUIRIES as Inquiry[],
      subscribers: INITIAL_SUBSCRIBERS,
    };
    this.init();
  }

  private init() {
    try {
      if (!fs.existsSync(DATA_DIR)) {
        fs.mkdirSync(DATA_DIR, { recursive: true });
      }
      if (fs.existsSync(DB_FILE)) {
        const fileContent = fs.readFileSync(DB_FILE, 'utf-8');
        const parsed = JSON.parse(fileContent);
        if (parsed && Array.isArray(parsed.destinations) && parsed.destinations.length >= 15) {
          this.data = parsed;
          return;
        }
        if (parsed) {
          this.data = {
            ...parsed,
            destinations: INITIAL_DESTINATIONS,
          };
          this.save();
          return;
        }
      }
      // Save initial
      this.save();
    } catch (err) {
      console.warn('Database initialization notice, using in-memory store:', err);
    }
  }

  private save() {
    try {
      if (!fs.existsSync(DATA_DIR)) {
        fs.mkdirSync(DATA_DIR, { recursive: true });
      }
      fs.writeFileSync(DB_FILE, JSON.stringify(this.data, null, 2), 'utf-8');
    } catch (err) {
      console.error('Error writing to db file:', err);
    }
  }

  // Destinations
  getDestinations(): DestinationSeed[] {
    return this.data.destinations;
  }

  getDestinationById(id: string): DestinationSeed | undefined {
    return this.data.destinations.find((d) => d.id === id);
  }

  addDestination(dest: Omit<DestinationSeed, 'id'> & { id?: string }): DestinationSeed {
    const newId =
      dest.id && dest.id.trim()
        ? dest.id.toLowerCase().replace(/\s+/g, '-')
        : `dest-${Date.now()}`;
    const newDest: DestinationSeed = {
      ...dest,
      id: newId,
      rating: dest.rating || 5.0,
      reviewCount: dest.reviewCount || 0,
      gallery: dest.gallery && dest.gallery.length > 0 ? dest.gallery : [dest.heroImage],
      highlights: dest.highlights && dest.highlights.length > 0 ? dest.highlights : [],
      itinerary: dest.itinerary && dest.itinerary.length > 0 ? dest.itinerary : [],
    };
    // Prepend new destination so it shows up at the top
    this.data.destinations = [newDest, ...this.data.destinations];
    this.save();
    return newDest;
  }

  updateDestination(id: string, updates: Partial<DestinationSeed>): DestinationSeed | null {
    const idx = this.data.destinations.findIndex((d) => d.id === id);
    if (idx === -1) return null;
    this.data.destinations[idx] = {
      ...this.data.destinations[idx],
      ...updates,
    };
    this.save();
    return this.data.destinations[idx];
  }

  deleteDestination(id: string): boolean {
    const initialLen = this.data.destinations.length;
    this.data.destinations = this.data.destinations.filter((d) => d.id !== id);
    if (this.data.destinations.length !== initialLen) {
      this.save();
      return true;
    }
    return false;
  }

  // Bookings
  getBookings(): Booking[] {
    return this.data.bookings;
  }

  addBooking(booking: Omit<Booking, 'id' | 'createdAt' | 'status'> & { status?: Booking['status'] }): Booking {
    const newBooking: Booking = {
      ...booking,
      id: `bk-${Date.now()}`,
      status: booking.status || 'pending',
      createdAt: new Date().toISOString(),
    };
    this.data.bookings = [newBooking, ...this.data.bookings];
    this.save();
    return newBooking;
  }

  updateBooking(id: string, updates: Partial<Booking>): Booking | null {
    const idx = this.data.bookings.findIndex((b) => b.id === id);
    if (idx === -1) return null;
    this.data.bookings[idx] = {
      ...this.data.bookings[idx],
      ...updates,
    };
    this.save();
    return this.data.bookings[idx];
  }

  deleteBooking(id: string): boolean {
    const initialLen = this.data.bookings.length;
    this.data.bookings = this.data.bookings.filter((b) => b.id !== id);
    if (this.data.bookings.length !== initialLen) {
      this.save();
      return true;
    }
    return false;
  }

  // Inquiries
  getInquiries(): Inquiry[] {
    return this.data.inquiries;
  }

  addInquiry(inquiry: { name: string; email: string; message: string }): Inquiry {
    const newInquiry: Inquiry = {
      id: `inq-${Date.now()}`,
      ...inquiry,
      status: 'new',
      createdAt: new Date().toISOString(),
    };
    this.data.inquiries = [newInquiry, ...this.data.inquiries];
    this.save();
    return newInquiry;
  }

  updateInquiry(id: string, updates: Partial<Inquiry>): Inquiry | null {
    const idx = this.data.inquiries.findIndex((i) => i.id === id);
    if (idx === -1) return null;
    this.data.inquiries[idx] = {
      ...this.data.inquiries[idx],
      ...updates,
    };
    this.save();
    return this.data.inquiries[idx];
  }

  deleteInquiry(id: string): boolean {
    const initialLen = this.data.inquiries.length;
    this.data.inquiries = this.data.inquiries.filter((i) => i.id !== id);
    if (this.data.inquiries.length !== initialLen) {
      this.save();
      return true;
    }
    return false;
  }

  // Subscribers
  getSubscribers(): Subscriber[] {
    return this.data.subscribers;
  }

  addSubscriber(email: string, source: string = 'newsletter'): Subscriber {
    const existing = this.data.subscribers.find((s) => s.email.toLowerCase() === email.toLowerCase());
    if (existing) return existing;
    const newSub: Subscriber = {
      id: `sub-${Date.now()}`,
      email,
      source,
      createdAt: new Date().toISOString(),
    };
    this.data.subscribers = [newSub, ...this.data.subscribers];
    this.save();
    return newSub;
  }

  // Stats
  getStats() {
    const totalDestinations = this.data.destinations.length;
    const totalBookings = this.data.bookings.length;
    const pendingBookings = this.data.bookings.filter((b) => b.status === 'pending').length;
    const confirmedBookings = this.data.bookings.filter((b) => b.status === 'confirmed').length;
    const totalRevenue = this.data.bookings
      .filter((b) => b.status === 'confirmed' || b.status === 'completed')
      .reduce((sum, b) => sum + (b.totalPrice || 0), 0);
    const totalInquiries = this.data.inquiries.length;
    const totalSubscribers = this.data.subscribers.length;

    return {
      totalDestinations,
      totalBookings,
      pendingBookings,
      confirmedBookings,
      totalRevenue,
      totalInquiries,
      totalSubscribers,
    };
  }

  resetToDefault() {
    this.data = {
      destinations: INITIAL_DESTINATIONS,
      bookings: INITIAL_BOOKINGS as Booking[],
      inquiries: INITIAL_INQUIRIES as Inquiry[],
      subscribers: INITIAL_SUBSCRIBERS,
    };
    this.save();
    return this.data;
  }
}

export const db = new DatabaseStore();
