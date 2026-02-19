# TribeCommerce 💃🕺

**Agentic Commerce Platform for Dance** — A full-stack marketplace connecting dancers, artists, and studios globally.

TribeCommerce enables artists to monetize their craft through classes, workshops, performances, and services, while providing dancers with a seamless booking experience. Built with modern web technologies and designed for scale.

## ✨ Features

- **For Dancers:** Browse and book events, manage bookings, discover artists
- **For Artists:** Create listings, manage schedules, track earnings, accept payments
- **Admin Tools:** User management, moderation, platform analytics
- **Real-time Booking:** Instant confirmation with Stripe payment integration
- **Responsive UI:** Mobile-first design with Tailwind CSS
- **Full-Stack TypeScript/JavaScript:** Express backend + React frontend
- **Database:** PostgreSQL with Prisma ORM
- **Authentication:** JWT with role-based access (USER, ARTIST, ADMIN)

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- PostgreSQL 14+
- Stripe account (for payments)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/TribeCommerce.git
   cd TribeCommerce
   ```

2. Set up environment variables:
   ```bash
   cp server/.env.example server/.env
   ```
   Edit `server/.env` with your database and Stripe credentials.

3. Install server dependencies and generate Prisma client:
   ```bash
   cd server
   npm install
   npx prisma generate
   npx prisma migrate dev --name init
   npx prisma seed
   ```

4. Install client dependencies:
   ```bash
   cd ../client
   npm install
   ```

5. Run both server and client in development:
   ```bash
   # Terminal 1 - Backend
   cd server
   npm run dev

   # Terminal 2 - Frontend
   cd client
   npm run dev
   ```

6. Open browser to `http://localhost:5173`

### Production Build

```bash
cd client
npm run build
# Serve the build folder with any static server, configure proxy to backend API
```

## 🏗️ Architecture

```
TribeCommerce/
├── server/           # Express.js API
│   ├── src/
│   │   ├── index.js  # Main server with routes
│   │   └── ...
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── seed.js
│   └── .env
├── client/           # React + Vite + Tailwind
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   └── ...
│   └── ...
├── docker-compose.yml
└── README.md
```

## 🔐 Demo Accounts

After running the seed script, you can log in with:

- **Dancer (User):** `dancer@example.com` / `password123`
- **Artist:** `artist@example.com` / `password123`

## 📊 Unicorn Potential: Why TribeCommerce Could Be a Unicorn

### Market Opportunity

The global dance industry is valued at over **$70 billion** and includes:
- Dance studios and fitness centers
- Performing arts schools
- Online dance education platforms
- Dancewear and equipment
- Events and competitions

TribeCommerce targets the **experience economy** segment: booking dance classes, workshops, performances, and personalized services—a multi-billion dollar niche with limited specialized platforms.

### Revenue Streams

1. **Transaction Fees** – 5-10% on each booking (industry standard for marketplaces)
2. **Artist Subscriptions** – Premium features for professionals (analytics, promotion, lower fees)
3. **Enterprise Solutions** – Studio management software, white-label marketplaces
4. **Dancewear Marketplace** – Cross-selling apparel and equipment
5. **API Licensing** – Provide booking infrastructure to third-party dance apps

With just 100,000 bookings/year at an average of $50/booking and 8% fee, annual revenue reaches $400k. Scaling to 10M bookings (top 0.1% of global dance transactions) yields $400M at same fee structure—unicorn territory.

### Network Effects

- **More artists** → more listings → more buyers → more bookings
- **More bookings** → richer data (popular styles, pricing trends, peak times) → better recommendations and price optimization → more conversions
- **Community features** (ratings, reviews, social sharing) create stickiness and word-of-mouth growth
- **Geographic expansion**: local network density first, then cross-location booking

### Defensibility

1. **Community Trust:** Review system, verified profiles, payment protection, dispute resolution
2. **Data Moat:** Booking patterns, artist performance metrics, pricing elasticity models, preferred styles by region
3. **Workflow Integration:** Artist dashboards, calendar sync, capacity management—switching costs for professionals
4. **Brand:** Being the go-to platform for dance experiences creates top-of-mind awareness
5. **Partnerships:** Studios, dancewear brands, festivals, competitions

### Scaling Path

1. **Solo creators & small studios** – focus on urban centers with high dance density (London, NYC, LA, Tokyo)
2. **Regional domination** – expand to national level with localized marketing, language, payment methods
3. **Enterprise sales** – manage large studio chains, performing arts schools, tour bookings
4. **Ecosystem** – open API for dance apps, integrate with wearables for fitness tracking, add AR/VR dance experiences

### Go-to-Market Strategy

- **Artist-first acquisition:** Offer 0% fees for first 6 months, provide free tools to create professional listings
- **Dancer onboarding:** Partner with dance schools, social media influencers, dance fitness apps
- **Content marketing:** "How to become a dance teacher", " monetizing your craft", "building a dance business"
- **Community events:** Sponsor local jams, battles, workshops; provide on-site booking kiosks

## 🛠️ Tech Stack

| Layer | Technology | Notes |
|-------|------------|-------|
| Frontend | React 18, Vite, Tailwind CSS | Rapid UI development, responsive |
| Backend | Node.js, Express | RESTful API |
| Database | PostgreSQL | Relational, robust |
| ORM | Prisma | Type-safe, migrations |
| Auth | JWT (bcrypt) | Stateless sessions |
| Payments | Stripe Connect | Marketplaces, split payments |
| DevOps | Docker Compose | Local dev & production |
| Deployment | Vercel (frontend), Railway/Render (backend), Supabase/Neon (Postgres) | Cloud-native |

## 🧪 Testing

```bash
cd server
npm test  # (Add jest/supertest later)
```

## 📄 License

MIT

---

*Built with agentic swarm intent — one unicorn candidate per day.*