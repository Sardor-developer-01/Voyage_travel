import express, { Request, Response, NextFunction } from 'express';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';
import dotenv from 'dotenv';
import { db } from './server/db';

dotenv.config();

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// Auth helper
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin123';
const VALID_TOKEN = 'voyage_expeditions_adm_sec_99418';

const requireAdminAuth = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized. Admin credentials required.' });
  }
  const token = authHeader.split(' ')[1];
  if (token !== VALID_TOKEN) {
    return res.status(403).json({ error: 'Forbidden. Invalid session token.' });
  }
  next();
};

// ----------------------------------------------------
// API ROUTES FIRST
// ----------------------------------------------------

// 1. Health check
app.get('/api/health', (req: Request, res: Response) => {
  res.json({
    status: 'online',
    timestamp: new Date().toISOString(),
    service: 'Voyage Expeditions Backend API',
  });
});

// 2. Authentication
app.post('/api/auth/login', (req: Request, res: Response) => {
  const { password } = req.body;
  if (password === ADMIN_PASSWORD) {
    return res.json({
      success: true,
      token: VALID_TOKEN,
      admin: {
        name: 'Expedition Director',
        email: 'director@voyage.luxury',
        role: 'Super Administrator',
      },
    });
  }
  return res.status(401).json({ success: false, error: 'Invalid admin password. Default is admin123' });
});

app.get('/api/auth/verify', (req: Request, res: Response) => {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.split(' ')[1] === VALID_TOKEN) {
    return res.json({
      authenticated: true,
      admin: {
        name: 'Expedition Director',
        email: 'director@voyage.luxury',
        role: 'Super Administrator',
      },
    });
  }
  return res.status(401).json({ authenticated: false });
});

// 3. Destinations CRUD
app.get('/api/destinations', (req: Request, res: Response) => {
  try {
    const destinations = db.getDestinations();
    res.json(destinations);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/destinations/:id', (req: Request, res: Response) => {
  const dest = db.getDestinationById(req.params.id);
  if (!dest) {
    return res.status(404).json({ error: 'Destination not found' });
  }
  res.json(dest);
});

app.post('/api/destinations', requireAdminAuth, (req: Request, res: Response) => {
  try {
    const newDest = db.addDestination(req.body);
    res.status(201).json(newDest);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

app.put('/api/destinations/:id', requireAdminAuth, (req: Request, res: Response) => {
  try {
    const updated = db.updateDestination(req.params.id, req.body);
    if (!updated) {
      return res.status(404).json({ error: 'Destination not found' });
    }
    res.json(updated);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

app.delete('/api/destinations/:id', requireAdminAuth, (req: Request, res: Response) => {
  try {
    const deleted = db.deleteDestination(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Destination not found' });
    }
    res.json({ success: true, message: 'Destination removed successfully' });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// 4. Bookings API
app.get('/api/bookings', (req: Request, res: Response) => {
  try {
    const bookings = db.getBookings();
    res.json(bookings);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/bookings', (req: Request, res: Response) => {
  try {
    const { destinationId, destinationName, customerName, customerEmail, travelDate, guestsCount, totalPrice } = req.body;
    if (!customerName || !customerEmail) {
      return res.status(400).json({ error: 'Customer name and email are required.' });
    }
    const booking = db.addBooking(req.body);
    res.status(201).json({ success: true, booking });
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

app.patch('/api/bookings/:id', requireAdminAuth, (req: Request, res: Response) => {
  try {
    const updated = db.updateBooking(req.params.id, req.body);
    if (!updated) {
      return res.status(404).json({ error: 'Booking not found' });
    }
    res.json(updated);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

app.delete('/api/bookings/:id', requireAdminAuth, (req: Request, res: Response) => {
  try {
    const deleted = db.deleteBooking(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Booking not found' });
    }
    res.json({ success: true });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// 5. Inquiries API
app.get('/api/inquiries', (req: Request, res: Response) => {
  try {
    const inquiries = db.getInquiries();
    res.json(inquiries);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/inquiries', (req: Request, res: Response) => {
  try {
    const { name, email, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Name, email, and message are required.' });
    }
    const inquiry = db.addInquiry({ name, email, message });
    res.status(201).json({ success: true, inquiry });
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

app.patch('/api/inquiries/:id', requireAdminAuth, (req: Request, res: Response) => {
  try {
    const updated = db.updateInquiry(req.params.id, req.body);
    if (!updated) {
      return res.status(404).json({ error: 'Inquiry not found' });
    }
    res.json(updated);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

app.delete('/api/inquiries/:id', requireAdminAuth, (req: Request, res: Response) => {
  try {
    const deleted = db.deleteInquiry(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Inquiry not found' });
    }
    res.json({ success: true });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// 6. Subscribers API
app.get('/api/subscribers', requireAdminAuth, (req: Request, res: Response) => {
  try {
    const subscribers = db.getSubscribers();
    res.json(subscribers);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/subscribers', (req: Request, res: Response) => {
  try {
    const { email, source } = req.body;
    if (!email || !email.includes('@')) {
      return res.status(400).json({ error: 'Valid email address is required.' });
    }
    const subscriber = db.addSubscriber(email, source);
    res.status(201).json({ success: true, subscriber });
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

// 7. Dashboard Stats API
app.get('/api/stats', (req: Request, res: Response) => {
  try {
    const stats = db.getStats();
    res.json(stats);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// 8. Reset to Seed Demo Data
app.post('/api/reset', requireAdminAuth, (req: Request, res: Response) => {
  try {
    const resetData = db.resetToDefault();
    res.json({ success: true, message: 'Store reset to factory demo records', data: resetData });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// 9. Download Complete Desktop Package ZIP
app.get('/api/download-package', async (req: Request, res: Response) => {
  try {
    const zipPath = path.join(process.cwd(), 'public', 'downloads', 'voyage-travel-desktop.zip');
    if (!fs.existsSync(zipPath)) {
      const { generateDesktopZip } = await import('./scripts/build-desktop-package');
      await generateDesktopZip();
    }
    res.download(zipPath, 'voyage-travel-desktop.zip', (err) => {
      if (err && !res.headersSent) {
        console.error('Download error:', err);
        res.status(500).json({ error: 'Failed to download desktop package' });
      }
    });
  } catch (err: any) {
    console.error('Package error:', err);
    res.status(500).json({ error: err.message });
  }
});

// ----------------------------------------------------
// VITE MIDDLEWARE & STATIC SERVING
// ----------------------------------------------------

async function startServer() {
  // Always serve static public images reliably
  const publicDir = path.join(process.cwd(), 'public');
  const imagesDir = path.join(publicDir, 'images');
  if (fs.existsSync(imagesDir)) {
    app.use('/images', express.static(imagesDir));
  }
  if (fs.existsSync(publicDir)) {
    app.use(express.static(publicDir));
  }

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
    }
    app.get('*', (req, res) => {
      const htmlPath = path.join(distPath, 'index.html');
      if (fs.existsSync(htmlPath)) {
        res.sendFile(htmlPath);
      } else {
        res.sendFile(path.join(process.cwd(), 'index.html'));
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Voyage Expeditions server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
