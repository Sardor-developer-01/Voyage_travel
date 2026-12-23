import {
  Destination,
  BookingRecord,
  ContactInquiry,
  SubscriberRecord,
  DashboardStats,
  BookingStatus,
} from '../types';

const API_BASE = '/api';

export async function fetchDestinations(): Promise<Destination[]> {
  try {
    const res = await fetch(`${API_BASE}/destinations`);
    if (!res.ok) throw new Error('Failed to fetch destinations');
    return await res.json();
  } catch (err) {
    console.warn('Backend fetchDestinations fallback error:', err);
    throw err;
  }
}

export async function createDestination(
  dest: Partial<Destination>,
  token: string
): Promise<Destination> {
  const res = await fetch(`${API_BASE}/destinations`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(dest),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: 'Failed to create destination' }));
    throw new Error(err.error || 'Failed to create destination');
  }
  return await res.json();
}

export async function updateDestination(
  id: string,
  dest: Partial<Destination>,
  token: string
): Promise<Destination> {
  const res = await fetch(`${API_BASE}/destinations/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(dest),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: 'Failed to update destination' }));
    throw new Error(err.error || 'Failed to update destination');
  }
  return await res.json();
}

export async function deleteDestination(id: string, token: string): Promise<boolean> {
  const res = await fetch(`${API_BASE}/destinations/${id}`, {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: 'Failed to delete destination' }));
    throw new Error(err.error || 'Failed to delete destination');
  }
  return true;
}

export async function fetchBookings(token: string): Promise<BookingRecord[]> {
  const res = await fetch(`${API_BASE}/bookings`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  if (!res.ok) throw new Error('Failed to fetch bookings');
  return await res.json();
}

export async function createBooking(booking: {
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
  specialRequests?: string;
}): Promise<BookingRecord> {
  const res = await fetch(`${API_BASE}/bookings`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(booking),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: 'Booking failed' }));
    throw new Error(err.error || 'Booking failed');
  }
  const data = await res.json();
  return data.booking;
}

export async function updateBookingStatus(
  id: string,
  status: BookingStatus,
  token: string
): Promise<BookingRecord> {
  const res = await fetch(`${API_BASE}/bookings/${id}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ status }),
  });
  if (!res.ok) throw new Error('Failed to update booking status');
  return await res.json();
}

export async function deleteBooking(id: string, token: string): Promise<boolean> {
  const res = await fetch(`${API_BASE}/bookings/${id}`, {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  if (!res.ok) throw new Error('Failed to delete booking');
  return true;
}

export async function fetchInquiries(token: string): Promise<ContactInquiry[]> {
  const res = await fetch(`${API_BASE}/inquiries`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  if (!res.ok) throw new Error('Failed to fetch inquiries');
  return await res.json();
}

export async function createInquiry(inquiry: {
  name: string;
  email: string;
  message: string;
}): Promise<ContactInquiry> {
  const res = await fetch(`${API_BASE}/inquiries`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(inquiry),
  });
  if (!res.ok) throw new Error('Failed to submit message');
  const data = await res.json();
  return data.inquiry;
}

export async function updateInquiryStatus(
  id: string,
  status: 'new' | 'replied' | 'archived',
  token: string
): Promise<ContactInquiry> {
  const res = await fetch(`${API_BASE}/inquiries/${id}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ status }),
  });
  if (!res.ok) throw new Error('Failed to update inquiry status');
  return await res.json();
}

export async function deleteInquiry(id: string, token: string): Promise<boolean> {
  const res = await fetch(`${API_BASE}/inquiries/${id}`, {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  if (!res.ok) throw new Error('Failed to delete inquiry');
  return true;
}

export async function fetchSubscribers(token: string): Promise<SubscriberRecord[]> {
  const res = await fetch(`${API_BASE}/subscribers`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  if (!res.ok) throw new Error('Failed to fetch subscribers');
  return await res.json();
}

export async function createSubscriber(
  email: string,
  source: string = 'newsletter'
): Promise<SubscriberRecord> {
  const res = await fetch(`${API_BASE}/subscribers`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, source }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: 'Subscription failed' }));
    throw new Error(err.error || 'Subscription failed');
  }
  const data = await res.json();
  return data.subscriber;
}

export async function fetchDashboardStats(token: string): Promise<DashboardStats> {
  const res = await fetch(`${API_BASE}/stats`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  if (!res.ok) throw new Error('Failed to load stats');
  return await res.json();
}

export async function adminLogin(password: string): Promise<{
  token: string;
  admin: { name: string; email: string; role: string };
}> {
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ password }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: 'Login failed' }));
    throw new Error(err.error || 'Invalid password');
  }
  return await res.json();
}

export async function adminResetDatabase(token: string): Promise<boolean> {
  const res = await fetch(`${API_BASE}/reset`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  if (!res.ok) throw new Error('Failed to reset database');
  return true;
}
