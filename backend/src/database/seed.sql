-- Seed Data for BookIt Backend

-- ===========================
-- EXPERIENCES DATA
-- ===========================
INSERT INTO experiences (id, name, description, image_url, price, location, duration_minutes, max_participants, category)
VALUES 
  (
    '123e4567-e89b-12d3-a456-426614174000',
    'Sunset Hiking Adventure',
    'Experience breathtaking views on a guided sunset hike through mountain trails. Perfect for nature lovers and photography enthusiasts.',
    'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500',
    79.99,
    'Rocky Mountains',
    180,
    10,
    'adventure'
  ),
  (
    '223e4567-e89b-12d3-a456-426614174001',
    'Gourmet Cooking Class',
    'Learn to prepare authentic Italian cuisine from a professional chef. Includes ingredients and a three-course meal to enjoy.',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500',
    129.99,
    'Downtown Kitchen Studio',
    240,
    8,
    'culinary'
  ),
  (
    '323e4567-e89b-12d3-a456-426614174002',
    'Scuba Diving Certification',
    'Get your PADI certification and explore vibrant coral reefs. All equipment provided by certified instructors.',
    'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=500',
    299.99,
    'Tropical Paradise Beach',
    360,
    6,
    'water-sports'
  ),
  (
    '423e4567-e89b-12d3-a456-426614174003',
    'Wine Tasting Tour',
    'Visit three local wineries and taste premium selections from our region. Includes sommelier guidance and cheese pairings.',
    'https://images.unsplash.com/photo-1510812431401-41d2cab2debf?w=500',
    159.99,
    'Wine Valley',
    240,
    15,
    'culinary'
  ),
  (
    '523e4567-e89b-12d3-a456-426614174004',
    'Private Yoga Retreat',
    'A rejuvenating 3-hour yoga and meditation session in a peaceful garden setting.',
    'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=500',
    89.99,
    'Zen Garden Retreat',
    180,
    12,
    'wellness'
  );

-- ===========================
-- SLOTS DATA
-- ===========================
-- Sunset Hiking Adventure slots
INSERT INTO slots (id, experience_id, date, time, status, capacity)
VALUES 
  ('523e4567-e89b-12d3-a456-426614174100', '123e4567-e89b-12d3-a456-426614174000', '2025-11-10', '16:00:00', 'available', 10),
  ('523e4567-e89b-12d3-a456-426614174101', '123e4567-e89b-12d3-a456-426614174000', '2025-11-10', '17:00:00', 'available', 10),
  ('523e4567-e89b-12d3-a456-426614174102', '123e4567-e89b-12d3-a456-426614174000', '2025-11-11', '16:00:00', 'available', 10),
  ('523e4567-e89b-12d3-a456-426614174103', '123e4567-e89b-12d3-a456-426614174000', '2025-11-12', '16:00:00', 'available', 10);

-- Gourmet Cooking Class slots
INSERT INTO slots (id, experience_id, date, time, status, capacity)
VALUES 
  ('623e4567-e89b-12d3-a456-426614174200', '223e4567-e89b-12d3-a456-426614174001', '2025-11-09', '18:00:00', 'available', 8),
  ('623e4567-e89b-12d3-a456-426614174201', '223e4567-e89b-12d3-a456-426614174001', '2025-11-11', '18:00:00', 'available', 8),
  ('623e4567-e89b-12d3-a456-426614174202', '223e4567-e89b-12d3-a456-426614174001', '2025-11-13', '18:00:00', 'available', 8);

-- Scuba Diving Certification slots
INSERT INTO slots (id, experience_id, date, time, status, capacity)
VALUES 
  ('723e4567-e89b-12d3-a456-426614174300', '323e4567-e89b-12d3-a456-426614174002', '2025-11-08', '09:00:00', 'available', 6),
  ('723e4567-e89b-12d3-a456-426614174301', '323e4567-e89b-12d3-a456-426614174002', '2025-11-10', '09:00:00', 'available', 6),
  ('723e4567-e89b-12d3-a456-426614174302', '323e4567-e89b-12d3-a456-426614174002', '2025-11-15', '09:00:00', 'available', 6);

-- Wine Tasting Tour slots
INSERT INTO slots (id, experience_id, date, time, status, capacity)
VALUES 
  ('823e4567-e89b-12d3-a456-426614174400', '423e4567-e89b-12d3-a456-426614174003', '2025-11-09', '14:00:00', 'available', 15),
  ('823e4567-e89b-12d3-a456-426614174401', '423e4567-e89b-12d3-a456-426614174003', '2025-11-12', '14:00:00', 'available', 15),
  ('823e4567-e89b-12d3-a456-426614174402', '423e4567-e89b-12d3-a456-426614174003', '2025-11-14', '14:00:00', 'available', 15);

-- Private Yoga Retreat slots
INSERT INTO slots (id, experience_id, date, time, status, capacity)
VALUES 
  ('923e4567-e89b-12d3-a456-426614174500', '523e4567-e89b-12d3-a456-426614174004', '2025-11-07', '09:00:00', 'available', 12),
  ('923e4567-e89b-12d3-a456-426614174501', '523e4567-e89b-12d3-a456-426614174004', '2025-11-10', '09:00:00', 'available', 12),
  ('923e4567-e89b-12d3-a456-426614174502', '523e4567-e89b-12d3-a456-426614174004', '2025-11-14', '09:00:00', 'available', 12),
  ('923e4567-e89b-12d3-a456-426614174503', '523e4567-e89b-12d3-a456-426614174004', '2025-11-17', '18:00:00', 'available', 12);

-- ===========================
-- PROMO CODES DATA
-- ===========================
INSERT INTO promos (id, code, value, description, is_active, max_uses, current_uses, valid_from, valid_until)
VALUES 
  (
    'a23e4567-e89b-12d3-a456-426614174001',
    'SAVE20',
    20.00,
    '20% off any experience',
    TRUE,
    100,
    15,
    '2025-11-01',
    '2025-12-31'
  ),
  (
    'b23e4567-e89b-12d3-a456-426614174002',
    'WELCOME10',
    10.00,
    '$10 off for first-time users',
    TRUE,
    50,
    8,
    '2025-11-01',
    '2025-11-30'
  ),
  (
    'c23e4567-e89b-12d3-a456-426614174003',
    'VIPGOLD',
    50.00,
    'VIP members gold tier discount',
    TRUE,
    NULL,
    5,
    '2025-11-01',
    '2025-12-31'
  ),
  (
    'd23e4567-e89b-12d3-a456-426614174004',
    'FREESHIP',
    15.00,
    'Free shipping on all bookings',
    FALSE,
    200,
    198,
    '2025-10-01',
    '2025-10-31'
  );

-- ===========================
-- SAMPLE BOOKINGS DATA (Optional)
-- ===========================
-- INSERT INTO bookings (id, user_name, user_contact, experience_id, slot_id, promo_code, promo_discount, status)
-- VALUES (
--   'b23e4567-e89b-12d3-a456-426614174601',
--   'John Doe',
--   'john@example.com',
--   '123e4567-e89b-12d3-a456-426614174000',
--   '523e4567-e89b-12d3-a456-426614174100',
--   'SAVE20',
--   20.00,
--   'confirmed'
-- );

