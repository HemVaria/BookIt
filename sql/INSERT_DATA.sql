-- ===========================
-- BOOKIT - INSERT DATA ONLY
-- ===========================
-- Run this if tables already exist

-- ===========================
-- INSERT EXPERIENCES DATA
-- ===========================
INSERT INTO experiences (id, name, description, image_url, price, location, duration_minutes, max_participants, category)
VALUES 
  (
    '123e4567-e89b-12d3-a456-426614174000',
    'Kayaking',
    'Curated small-group experience. Certified guide. Safety first with gear included.',
    'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500',
    999,
    'Udupi',
    180,
    6,
    'water-sports'
  ),
  (
    '223e4567-e89b-12d3-a456-426614174001',
    'Nandi Hills Sunrise',
    'Curated small-group experience. Certified guide. Safety first with gear included.',
    'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500',
    899,
    'Bangalore',
    240,
    10,
    'adventure'
  ),
  (
    '323e4567-e89b-12d3-a456-426614174002',
    'Coffee Trail',
    'Curated small-group experience. Certified guide. Safety first with gear included.',
    'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=500',
    1299,
    'Coorg',
    360,
    8,
    'culinary'
  ),
  (
    '423e4567-e89b-12d3-a456-426614174003',
    'Scuba Diving Certification',
    'Get certified and explore vibrant coral reefs. All equipment provided by certified instructors.',
    'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=500',
    2999,
    'Tropical Paradise Beach',
    360,
    6,
    'water-sports'
  ),
  (
    '523e4567-e89b-12d3-a456-426614174004',
    'Wine Tasting Tour',
    'Visit local wineries and taste premium selections. Includes sommelier guidance and cheese pairings.',
    'https://images.unsplash.com/photo-1510812431401-41d2cab2debf?w=500',
    1599,
    'Wine Valley',
    240,
    15,
    'culinary'
  )
ON CONFLICT DO NOTHING;

-- ===========================
-- INSERT SLOTS DATA
-- ===========================
-- Kayaking slots
INSERT INTO slots (experience_id, date, time, status, capacity) VALUES
  ('123e4567-e89b-12d3-a456-426614174000', '2025-11-08', '08:00:00', 'available', 6),
  ('123e4567-e89b-12d3-a456-426614174000', '2025-11-09', '08:00:00', 'available', 6),
  ('123e4567-e89b-12d3-a456-426614174000', '2025-11-10', '08:00:00', 'available', 6),
  ('123e4567-e89b-12d3-a456-426614174000', '2025-11-11', '16:00:00', 'available', 6)
ON CONFLICT DO NOTHING;

-- Nandi Hills Sunrise slots
INSERT INTO slots (experience_id, date, time, status, capacity) VALUES
  ('223e4567-e89b-12d3-a456-426614174001', '2025-11-08', '05:30:00', 'available', 10),
  ('223e4567-e89b-12d3-a456-426614174001', '2025-11-09', '05:30:00', 'available', 10),
  ('223e4567-e89b-12d3-a456-426614174001', '2025-11-10', '05:30:00', 'available', 10),
  ('223e4567-e89b-12d3-a456-426614174001', '2025-11-12', '05:30:00', 'available', 10)
ON CONFLICT DO NOTHING;

-- Coffee Trail slots
INSERT INTO slots (experience_id, date, time, status, capacity) VALUES
  ('323e4567-e89b-12d3-a456-426614174002', '2025-11-07', '09:00:00', 'available', 8),
  ('323e4567-e89b-12d3-a456-426614174002', '2025-11-09', '09:00:00', 'available', 8),
  ('323e4567-e89b-12d3-a456-426614174002', '2025-11-11', '09:00:00', 'available', 8),
  ('323e4567-e89b-12d3-a456-426614174002', '2025-11-14', '09:00:00', 'available', 8)
ON CONFLICT DO NOTHING;

-- Scuba Diving Certification slots
INSERT INTO slots (experience_id, date, time, status, capacity) VALUES
  ('423e4567-e89b-12d3-a456-426614174003', '2025-11-08', '09:00:00', 'available', 6),
  ('423e4567-e89b-12d3-a456-426614174003', '2025-11-10', '09:00:00', 'available', 6),
  ('423e4567-e89b-12d3-a456-426614174003', '2025-11-15', '09:00:00', 'available', 6)
ON CONFLICT DO NOTHING;

-- Wine Tasting Tour slots
INSERT INTO slots (experience_id, date, time, status, capacity) VALUES
  ('523e4567-e89b-12d3-a456-426614174004', '2025-11-09', '14:00:00', 'available', 15),
  ('523e4567-e89b-12d3-a456-426614174004', '2025-11-12', '14:00:00', 'available', 15),
  ('523e4567-e89b-12d3-a456-426614174004', '2025-11-14', '14:00:00', 'available', 15)
ON CONFLICT DO NOTHING;

-- ===========================
-- INSERT PROMO CODES
-- ===========================
INSERT INTO promos (code, value, description, is_active, max_uses, valid_from, valid_until) VALUES
  ('SAVE20', 20.00, '20% off any experience', TRUE, 100, '2025-11-01', '2025-12-31'),
  ('WELCOME10', 10.00, '$10 off for first-time users', TRUE, 50, '2025-11-01', '2025-11-30'),
  ('VIPGOLD', 50.00, 'VIP members gold tier discount', TRUE, NULL, '2025-11-01', '2025-12-31')
ON CONFLICT DO NOTHING;
