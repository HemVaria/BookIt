import { supabaseAdmin } from '../config/supabase.js';

/**
 * Seed script to populate the database with sample data
 * Run with: npm run seed
 */

const seedData = async () => {
  try {
    console.log('🌱 Starting database seed...\n');

    // Experiences
    const experiences = [
      {
        id: '123e4567-e89b-12d3-a456-426614174000',
        name: 'Sunset Hiking Adventure',
        description:
          'Experience breathtaking views on a guided sunset hike through mountain trails. Perfect for nature lovers and photography enthusiasts.',
        image_url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500',
        price: 79.99,
        location: 'Rocky Mountains',
        duration_minutes: 180,
        max_participants: 10,
        category: 'adventure',
      },
      {
        id: '223e4567-e89b-12d3-a456-426614174001',
        name: 'Gourmet Cooking Class',
        description:
          'Learn to prepare authentic Italian cuisine from a professional chef. Includes ingredients and a three-course meal to enjoy.',
        image_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500',
        price: 129.99,
        location: 'Downtown Kitchen Studio',
        duration_minutes: 240,
        max_participants: 8,
        category: 'culinary',
      },
      {
        id: '323e4567-e89b-12d3-a456-426614174002',
        name: 'Scuba Diving Certification',
        description:
          'Get your PADI certification and explore vibrant coral reefs. All equipment provided by certified instructors.',
        image_url: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=500',
        price: 299.99,
        location: 'Tropical Paradise Beach',
        duration_minutes: 360,
        max_participants: 6,
        category: 'water-sports',
      },
      {
        id: '423e4567-e89b-12d3-a456-426614174003',
        name: 'Wine Tasting Tour',
        description:
          'Visit three local wineries and taste premium selections from our region. Includes sommelier guidance and cheese pairings.',
        image_url: 'https://images.unsplash.com/photo-1510812431401-41d2cab2debf?w=500',
        price: 159.99,
        location: 'Wine Valley',
        duration_minutes: 240,
        max_participants: 15,
        category: 'culinary',
      },
      {
        id: '523e4567-e89b-12d3-a456-426614174004',
        name: 'Private Yoga Retreat',
        description:
          'A rejuvenating 3-hour yoga and meditation session in a peaceful garden setting.',
        image_url: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=500',
        price: 89.99,
        location: 'Zen Garden Retreat',
        duration_minutes: 180,
        max_participants: 12,
        category: 'wellness',
      },
    ];

    const { error: experiencesError } = await supabaseAdmin
      .from('experiences')
      .insert(experiences);

    if (experiencesError) throw experiencesError;
    console.log('✅ Experiences seeded successfully\n');

    // Slots
    const slots = [
      // Sunset Hiking
      {
        id: '523e4567-e89b-12d3-a456-426614174100',
        experience_id: '123e4567-e89b-12d3-a456-426614174000',
        date: '2025-11-10',
        time: '16:00:00',
        status: 'available',
        capacity: 10,
      },
      {
        id: '523e4567-e89b-12d3-a456-426614174101',
        experience_id: '123e4567-e89b-12d3-a456-426614174000',
        date: '2025-11-10',
        time: '17:00:00',
        status: 'available',
        capacity: 10,
      },
      {
        id: '523e4567-e89b-12d3-a456-426614174102',
        experience_id: '123e4567-e89b-12d3-a456-426614174000',
        date: '2025-11-11',
        time: '16:00:00',
        status: 'available',
        capacity: 10,
      },
      // Cooking Class
      {
        id: '623e4567-e89b-12d3-a456-426614174200',
        experience_id: '223e4567-e89b-12d3-a456-426614174001',
        date: '2025-11-09',
        time: '18:00:00',
        status: 'available',
        capacity: 8,
      },
      {
        id: '623e4567-e89b-12d3-a456-426614174201',
        experience_id: '223e4567-e89b-12d3-a456-426614174001',
        date: '2025-11-11',
        time: '18:00:00',
        status: 'available',
        capacity: 8,
      },
      // Scuba Diving
      {
        id: '723e4567-e89b-12d3-a456-426614174300',
        experience_id: '323e4567-e89b-12d3-a456-426614174002',
        date: '2025-11-08',
        time: '09:00:00',
        status: 'available',
        capacity: 6,
      },
      {
        id: '723e4567-e89b-12d3-a456-426614174301',
        experience_id: '323e4567-e89b-12d3-a456-426614174002',
        date: '2025-11-10',
        time: '09:00:00',
        status: 'available',
        capacity: 6,
      },
      // Wine Tasting
      {
        id: '823e4567-e89b-12d3-a456-426614174400',
        experience_id: '423e4567-e89b-12d3-a456-426614174003',
        date: '2025-11-09',
        time: '14:00:00',
        status: 'available',
        capacity: 15,
      },
      // Yoga
      {
        id: '923e4567-e89b-12d3-a456-426614174500',
        experience_id: '523e4567-e89b-12d3-a456-426614174004',
        date: '2025-11-07',
        time: '09:00:00',
        status: 'available',
        capacity: 12,
      },
      {
        id: '923e4567-e89b-12d3-a456-426614174501',
        experience_id: '523e4567-e89b-12d3-a456-426614174004',
        date: '2025-11-10',
        time: '09:00:00',
        status: 'available',
        capacity: 12,
      },
    ];

    const { error: slotsError } = await supabaseAdmin
      .from('slots')
      .insert(slots);

    if (slotsError) throw slotsError;
    console.log('✅ Slots seeded successfully\n');

    // Promos
    const promos = [
      {
        id: 'a23e4567-e89b-12d3-a456-426614174001',
        code: 'SAVE20',
        value: 20.0,
        description: '20% off any experience',
        is_active: true,
        max_uses: 100,
        current_uses: 0,
        valid_from: '2025-11-01',
        valid_until: '2025-12-31',
      },
      {
        id: 'b23e4567-e89b-12d3-a456-426614174002',
        code: 'WELCOME10',
        value: 10.0,
        description: '$10 off for first-time users',
        is_active: true,
        max_uses: 50,
        current_uses: 0,
        valid_from: '2025-11-01',
        valid_until: '2025-11-30',
      },
      {
        id: 'c23e4567-e89b-12d3-a456-426614174003',
        code: 'VIPGOLD',
        value: 50.0,
        description: 'VIP members gold tier discount',
        is_active: true,
        valid_from: '2025-11-01',
        valid_until: '2025-12-31',
      },
      {
        id: 'd23e4567-e89b-12d3-a456-426614174004',
        code: 'FREESHIP',
        value: 15.0,
        description: 'Free shipping on all bookings',
        is_active: false,
        max_uses: 200,
        current_uses: 198,
        valid_from: '2025-10-01',
        valid_until: '2025-10-31',
      },
    ];

    const { error: promosError } = await supabaseAdmin
      .from('promos')
      .insert(promos);

    if (promosError) throw promosError;
    console.log('✅ Promo codes seeded successfully\n');

    console.log('🎉 Database seed completed successfully!');
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedData();
