const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  // Hash a default password
  const hashedPassword = await bcrypt.hash('password123', 10);

  // Create demo users: one regular user, one artist
  const user1 = await prisma.user.upsert({
    where: { email: 'dancer@example.com' },
    update: {},
    create: {
      email: 'dancer@example.com',
      username: 'dancer1',
      password: hashedPassword,
      role: 'USER',
    },
  });

  const artist1 = await prisma.user.upsert({
    where: { email: 'artist@example.com' },
    update: {},
    create: {
      email: 'artist@example.com',
      username: 'artist1',
      password: hashedPassword,
      role: 'ARTIST',
    },
  });

  // Create profiles
  await prisma.profile.upsert({
    where: { userId: user1.id },
    update: {},
    create: {
      userId: user1.id,
      bio: 'Passionate dancer looking to learn new styles.',
      location: 'London, UK',
      specialties: ['hip-hop', 'contemporary'],
    },
  });

  await prisma.profile.upsert({
    where: { userId: artist1.id },
    update: {},
    create: {
      userId: artist1.id,
      bio: 'Professional dancer and choreographer with 10 years experience.',
      avatar: 'https://images.unsplash.com/photo-1547153760-18fc86324498?w=150&h=150&fit=crop',
      location: 'London, UK',
      website: 'https://artist.dance',
      socialLinks: { instagram: '@artist1', tiktok: '@artist1' },
      specialties: ['ballet', 'contemporary', 'jazz'],
    },
  });

  // Create a listing
  const listing = await prisma.listing.create({
    data: {
      title: 'Contemporary Dance Workshop',
      description: 'An intensive 2-hour workshop focusing on fluid movement and expression. All levels welcome.',
      type: 'WORKSHOP',
      price: 35.00,
      currency: 'usd',
      location: 'Studio 1, DanceHub London',
      address: { city: 'London', country: 'UK' },
      mediaUrls: ['https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=800'],
      artistId: artist1.id,
      schedule: {
        recurring: false,
        date: '2026-02-25',
        startTime: '18:00',
        endTime: '20:00',
        timezone: 'Europe/London',
      },
      capacity: 20,
    },
  });

  console.log(`Seeded: ${user1.username} (user), ${artist1.username} (artist), listing: ${listing.title}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });