require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { body, validationResult } = require('express-validator');
const Stripe = require('stripe');

const app = express();
const prisma = new PrismaClient();
const stripe = Stripe(process.env.STRIPE_SECRET_KEY);

// Middleware
app.use(helmet());
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

// Auth middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) return res.sendStatus(401);

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
};

// Role-based access
const requireRole = (roles) => (req, res, next) => {
  if (!roles.includes(req.user.role)) return res.sendStatus(403);
  next();
};

// Auth routes
app.post('/api/auth/register', [
  body('email').isEmail(),
  body('username').isLength({ min: 3 }),
  body('password').isLength({ min: 6 }),
  body('role').optional().isIn(['USER', 'ARTIST'])
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { email, username, password, role = 'USER' } = req.body;
    const existing = await prisma.user.findFirst({ where: { OR: [{ email }, { username }] } });
    if (existing) return res.status(400).json({ error: 'User already exists' });

    const hashed = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: { email, username, password: hashed, role },
    });

    // Create empty profile
    await prisma.profile.create({ data: { userId: user.id } });

    const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.status(201).json({ user: { id: user.id, email: user.email, username: user.username, role: user.role }, token });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Server error' });
  }
});

app.post('/api/auth/login', [
  body('email').isEmail(),
  body('password').exists()
], async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) return res.status(401).json({ error: 'Invalid credentials' });

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(401).json({ error: 'Invalid credentials' });

    const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.json({ user: { id: user.id, email: user.email, username: user.username, role: user.role }, token });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Server error' });
  }
});

// Profile routes
app.get('/api/profile/me', authenticateToken, async (req, res) => {
  const profile = await prisma.profile.findUnique({ where: { userId: req.user.id } });
  res.json(profile);
});

app.put('/api/profile/me', authenticateToken, [
  body('bio').optional().isString(),
  body('location').optional().isString(),
  body('specialties').optional().isArray()
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const profile = await prisma.profile.update({
    where: { userId: req.user.id },
    data: {
      bio: req.body.bio,
      location: req.body.location,
      specialties: req.body.specialties,
      avatar: req.body.avatar,
      website: req.body.website,
      socialLinks: req.body.socialLinks,
    },
  });
  res.json(profile);
});

// Listings routes
app.get('/api/listings', async (req, res) => {
  const { type, location, artistId } = req.query;
  const where = {};
  if (type) where.type = type;
  if (location) where.location = { contains: location, mode: 'insensitive' };
  if (artistId) where.artistId = artistId;

  const listings = await prisma.listing.findMany({
    where,
    include: {
      artist: { select: { id: true, username: true, profile: { select: { avatar: true, location: true } } } },
      _count: { select: { bookings: true, reviews: true } },
    },
    orderBy: { createdAt: 'desc' },
  });
  res.json(listings);
});

app.get('/api/listings/:id', async (req, res) => {
  const listing = await prisma.listing.findUnique({
    where: { id: req.params.id },
    include: {
      artist: { select: { id: true, username: true, profile: { select: { avatar: true, bio: true, location: true, website: true, socialLinks: true } } } },
      reviews: { include: { user: { select: { username: true } } }, orderBy: { createdAt: 'desc' } },
    },
  });
  if (!listing) return res.status(404).json({ error: 'Listing not found' });
  res.json(listing);
});

app.post('/api/listings', authenticateToken, [
  body('title').isLength({ min: 3 }),
  body('description').isLength({ min: 10 }),
  body('type').isIn(['CLASS', 'WORKSHOP', 'PERFORMANCE', 'SERVICE']),
  body('price').isFloat({ min: 0 }),
  body('location').optional().isString(),
  body('capacity').optional().isInt({ min: 1 })
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  // Only artists can create listings
  if (req.user.role !== 'ARTIST') return res.sendStatus(403);

  const listing = await prisma.listing.create({
    data: {
      title: req.body.title,
      description: req.body.description,
      type: req.body.type,
      price: req.body.price,
      currency: 'usd',
      location: req.body.location,
      address: req.body.address,
      mediaUrls: req.body.mediaUrls || [],
      artistId: req.user.id,
      schedule: req.body.schedule,
      capacity: req.body.capacity,
    },
  });
  res.status(201).json(listing);
});

app.put('/api/listings/:id', authenticateToken, async (req, res) => {
  const listing = await prisma.listing.findFirst({
    where: { id: req.params.id, artistId: req.user.id },
  });
  if (!listing) return res.status(404).json({ error: 'Not found or unauthorized' });

  const updated = await prisma.listing.update({
    where: { id: req.params.id },
    data: req.body,
  });
  res.json(updated);
});

app.delete('/api/listings/:id', authenticateToken, async (req, res) => {
  const listing = await prisma.listing.findFirst({
    where: { id: req.params.id, artistId: req.user.id },
  });
  if (!listing) return res.status(404).json({ error: 'Not found or unauthorized' });

  await prisma.listing.delete({ where: { id: req.params.id } });
  res.sendStatus(204);
});

// Bookings
app.post('/api/bookings', authenticateToken, [
  body('listingId').isString(),
  body('seats').optional().isInt({ min: 1 })
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const listing = await prisma.listing.findUnique({ where: { id: req.body.listingId } });
  if (!listing) return res.status(404).json({ error: 'Listing not found' });

  const totalPrice = listing.price * (req.body.seats || 1);

  // Create Stripe payment intent (simulated; in production use actual Stripe)
  let paymentIntentId = null;
  try {
    const intent = await stripe.paymentIntents.create({
      amount: Math.round(totalPrice * 100),
      currency: listing.currency,
      metadata: { listingId: listing.id, userId: req.user.id },
    });
    paymentIntentId = intent.id;
  } catch (e) {
    console.error('Stripe error:', e.message);
    // Continue without Stripe for demo
  }

  const booking = await prisma.booking.create({
    data: {
      listingId: listing.id,
      userId: req.user.id,
      seats: req.body.seats || 1,
      totalPrice: totalPrice,
      status: 'PENDING',
      paymentId: paymentIntentId,
      notes: req.body.notes,
    },
  });

  // Record payment
  if (paymentIntentId) {
    await prisma.payment.create({
      data: {
        userId: req.user.id,
        listingId: listing.id,
        bookingId: booking.id,
        amount: totalPrice,
        currency: listing.currency,
        stripeIntent: paymentIntentId,
        status: 'PENDING',
      },
    });
  }

  res.status(201).json(booking);
});

app.get('/api/bookings/my', authenticateToken, async (req, res) => {
  const bookings = await prisma.booking.findMany({
    where: { userId: req.user.id },
    include: { listing: true },
    orderBy: { createdAt: 'desc' },
  });
  res.json(bookings);
});

app.put('/api/bookings/:id/confirm', authenticateToken, async (req, res) => {
  // Artist can confirm booking for their listing
  const booking = await prisma.booking.findUnique({
    where: { id: req.params.id },
    include: { listing: true },
  });
  if (!booking) return res.status(404).json({ error: 'Booking not found' });
  if (booking.listing.artistId !== req.user.id) return res.sendStatus(403);

  const updated = await prisma.booking.update({
    where: { id: req.params.id },
    data: { status: 'CONFIRMED' },
  });
  res.json(updated);
});

// Reviews
app.post('/api/reviews', authenticateToken, [
  body('listingId').isString(),
  body('rating').isInt({ min: 1, max: 5 }),
  body('comment').optional().isString()
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  // User can only review bookings they've made (simplified: just check they have a booking)
  const booking = await prisma.booking.findFirst({
    where: { listingId: req.body.listingId, userId: req.user.id, status: 'COMPLETED' },
  });
  if (!booking) return res.status(400).json({ error: 'Cannot review without completed booking' });

  const existingReview = await prisma.review.findFirst({
    where: { listingId: req.body.listingId, userId: req.user.id },
  });
  if (existingReview) return res.status(400).json({ error: 'Already reviewed' });

  const review = await prisma.review.create({
    data: {
      listingId: req.body.listingId,
      userId: req.user.id,
      rating: req.body.rating,
      comment: req.body.comment,
    },
  });
  res.status(201).json(review);
});

// Artist earnings summary
app.get('/api/artist/earnings', authenticateToken, requireRole(['ARTIST', 'ADMIN']), async (req, res) => {
  const listings = await prisma.listing.findMany({
    where: { artistId: req.user.id },
    include: {
      bookings: { where: { status: 'CONFIRMED' }, include: { payment: true } },
    },
  });

  let totalBookings = 0;
  let totalRevenue = 0;
  for (const listing of listings) {
    totalBookings += listing.bookings.length;
    for (const booking of listing.bookings) {
      totalRevenue += booking.totalPrice;
    }
  }

  res.json({ listingsCount: listings.length, totalBookings, totalRevenue });
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`TribeCommerce API running on port ${PORT}`);
});