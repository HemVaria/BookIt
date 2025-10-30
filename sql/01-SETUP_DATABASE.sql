-- ===========================
-- BOOKIT DATABASE SETUP
-- ===========================
-- Copy and paste this entire script into Supabase SQL Editor and run it

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ===========================
-- CREATE EXPERIENCES TABLE
-- ===========================
CREATE TABLE IF NOT EXISTS experiences (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  image_url VARCHAR(500),
  price DECIMAL(10, 2) NOT NULL,
  location VARCHAR(255),
  duration_minutes INT,
  max_participants INT,
  category VARCHAR(100),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- ===========================
-- CREATE SLOTS TABLE
-- ===========================
CREATE TABLE IF NOT EXISTS slots (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  experience_id UUID NOT NULL REFERENCES experiences(id) ON DELETE CASCADE,
  date DATE NOT NULL,
  time TIME NOT NULL,
  status VARCHAR(50) DEFAULT 'available' CHECK (status IN ('available', 'booked')),
  capacity INT DEFAULT 1,
  booked_count INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(experience_id, date, time)
);

-- ===========================
-- CREATE BOOKINGS TABLE
-- ===========================
CREATE TABLE IF NOT EXISTS bookings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_name VARCHAR(100) NOT NULL,
  user_contact VARCHAR(255) NOT NULL,
  experience_id UUID NOT NULL REFERENCES experiences(id) ON DELETE RESTRICT,
  slot_id UUID NOT NULL REFERENCES slots(id) ON DELETE RESTRICT,
  promo_code VARCHAR(50),
  promo_discount DECIMAL(5, 2) DEFAULT 0,
  status VARCHAR(50) DEFAULT 'confirmed' CHECK (status IN ('confirmed', 'cancelled', 'completed')),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- ===========================
-- CREATE PROMOS TABLE
-- ===========================
CREATE TABLE IF NOT EXISTS promos (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  code VARCHAR(50) NOT NULL UNIQUE,
  value DECIMAL(5, 2) NOT NULL,
  description TEXT,
  is_active BOOLEAN DEFAULT TRUE,
  max_uses INT,
  current_uses INT DEFAULT 0,
  valid_from DATE,
  valid_until DATE,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- ===========================
-- CREATE INDEXES
-- ===========================
CREATE INDEX idx_slots_experience_id ON slots(experience_id);
CREATE INDEX idx_slots_date ON slots(date);
CREATE INDEX idx_slots_status ON slots(status);
CREATE INDEX idx_bookings_experience_id ON bookings(experience_id);
CREATE INDEX idx_bookings_slot_id ON bookings(slot_id);
CREATE INDEX idx_bookings_user_contact ON bookings(user_contact);
CREATE INDEX idx_bookings_status ON bookings(status);
CREATE INDEX idx_promos_code ON promos(code);
CREATE INDEX idx_promos_is_active ON promos(is_active);

-- ===========================
-- ENABLE ROW LEVEL SECURITY
-- ===========================
ALTER TABLE experiences ENABLE ROW LEVEL SECURITY;
ALTER TABLE slots ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE promos ENABLE ROW LEVEL SECURITY;

-- ===========================
-- CREATE RLS POLICIES
-- ===========================
CREATE POLICY "allow_public_read_experiences" ON experiences FOR SELECT USING (true);
CREATE POLICY "allow_public_read_slots" ON slots FOR SELECT USING (true);
CREATE POLICY "allow_public_read_bookings" ON bookings FOR SELECT USING (true);
CREATE POLICY "allow_public_insert_bookings" ON bookings FOR INSERT WITH CHECK (true);
CREATE POLICY "allow_public_read_promos" ON promos FOR SELECT USING (is_active = true);

-- ===========================
-- INSERT EXPERIENCES DATA
-- ===========================
INSERT INTO experiences (id, name, description, image_url, price, location, duration_minutes, max_participants, category)
VALUES 
  (
    '123e4567-e89b-12d3-a456-426614174000',
    'Kayaking',
    'Curated small-group experience. Certified guide. Safety first with gear included.',
    'https://images.unsplash.com/photo-1511632765486-a01980e01a18',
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
    'https://images.unsplash.com/photo-1506905925346-21bda4d32df4',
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
    'https://images.unsplash.com/photo-1559056199-641a0ac8b8fc',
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
    'https://images.unsplash.com/photo-1544551763-46a013bb70d5',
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
    'https://images.unsplash.com/photo-1569718776122-bf7e2aca69e4',
    1599,
    'Wine Valley',
    240,
    15,
    'culinary'
  ),
  (
    '623e4567-e89b-12d3-a456-426614174005',
    'Boat Cruise',
    'Curated small-group experience. Certified guide. Safety first with gear included.',
    'https://images.unsplash.com/photo-1559827260-dc66d52bef19',
    999,
    'Sunderban',
    180,
    12,
    'water-sports'
  ),
  (
    '723e4567-e89b-12d3-a456-426614174006',
    'Bunjee Jumping',
    'Curated small-group experience. Certified guide. Safety first with gear included.',
    'https://images.unsplash.com/photo-1602088113235-229c19758e9f',
    999,
    'Manali',
    60,
    10,
    'adventure'
  ),
  (
    '823e4567-e89b-12d3-a456-426614174007',
    'Kayaking - Karnataka',
    'Curated small-group experience. Certified guide. Safety first with gear included.',
    'https://images.unsplash.com/photo-1511632765486-a01980e01a18',
    999,
    'Udupi, Karnataka',
    180,
    6,
    'water-sports'
  );

-- ===========================
-- INSERT SLOTS DATA
-- ===========================
-- Kayaking slots
INSERT INTO slots (experience_id, date, time, status, capacity) VALUES
  ('123e4567-e89b-12d3-a456-426614174000', '2025-11-08', '08:00:00', 'available', 6),
  ('123e4567-e89b-12d3-a456-426614174000', '2025-11-09', '08:00:00', 'available', 6),
  ('123e4567-e89b-12d3-a456-426614174000', '2025-11-10', '08:00:00', 'available', 6),
  ('123e4567-e89b-12d3-a456-426614174000', '2025-11-11', '16:00:00', 'available', 6);

-- Nandi Hills Sunrise slots
INSERT INTO slots (experience_id, date, time, status, capacity) VALUES
  ('223e4567-e89b-12d3-a456-426614174001', '2025-11-08', '05:30:00', 'available', 10),
  ('223e4567-e89b-12d3-a456-426614174001', '2025-11-09', '05:30:00', 'available', 10),
  ('223e4567-e89b-12d3-a456-426614174001', '2025-11-10', '05:30:00', 'available', 10),
  ('223e4567-e89b-12d3-a456-426614174001', '2025-11-12', '05:30:00', 'available', 10);

-- Coffee Trail slots
INSERT INTO slots (experience_id, date, time, status, capacity) VALUES
  ('323e4567-e89b-12d3-a456-426614174002', '2025-11-07', '09:00:00', 'available', 8),
  ('323e4567-e89b-12d3-a456-426614174002', '2025-11-09', '09:00:00', 'available', 8),
  ('323e4567-e89b-12d3-a456-426614174002', '2025-11-11', '09:00:00', 'available', 8),
  ('323e4567-e89b-12d3-a456-426614174002', '2025-11-14', '09:00:00', 'available', 8);

-- Scuba Diving Certification slots
INSERT INTO slots (experience_id, date, time, status, capacity) VALUES
  ('423e4567-e89b-12d3-a456-426614174003', '2025-11-08', '09:00:00', 'available', 6),
  ('423e4567-e89b-12d3-a456-426614174003', '2025-11-10', '09:00:00', 'available', 6),
  ('423e4567-e89b-12d3-a456-426614174003', '2025-11-15', '09:00:00', 'available', 6);

-- Wine Tasting Tour slots
INSERT INTO slots (experience_id, date, time, status, capacity) VALUES
  ('523e4567-e89b-12d3-a456-426614174004', '2025-11-09', '14:00:00', 'available', 15),
  ('523e4567-e89b-12d3-a456-426614174004', '2025-11-12', '14:00:00', 'available', 15),
  ('523e4567-e89b-12d3-a456-426614174004', '2025-11-14', '14:00:00', 'available', 15);

-- Boat Cruise slots
INSERT INTO slots (experience_id, date, time, status, capacity) VALUES
  ('623e4567-e89b-12d3-a456-426614174005', '2025-11-08', '10:00:00', 'available', 12),
  ('623e4567-e89b-12d3-a456-426614174005', '2025-11-09', '10:00:00', 'available', 12),
  ('623e4567-e89b-12d3-a456-426614174005', '2025-11-10', '10:00:00', 'available', 12),
  ('623e4567-e89b-12d3-a456-426614174005', '2025-11-12', '14:00:00', 'available', 12);

-- Bunjee Jumping slots
INSERT INTO slots (experience_id, date, time, status, capacity) VALUES
  ('723e4567-e89b-12d3-a456-426614174006', '2025-11-07', '08:00:00', 'available', 10),
  ('723e4567-e89b-12d3-a456-426614174006', '2025-11-09', '08:00:00', 'available', 10),
  ('723e4567-e89b-12d3-a456-426614174006', '2025-11-11', '08:00:00', 'available', 10),
  ('723e4567-e89b-12d3-a456-426614174006', '2025-11-13', '15:00:00', 'available', 10);

-- Kayaking Karnataka slots
INSERT INTO slots (experience_id, date, time, status, capacity) VALUES
  ('823e4567-e89b-12d3-a456-426614174007', '2025-11-08', '08:00:00', 'available', 6),
  ('823e4567-e89b-12d3-a456-426614174007', '2025-11-09', '08:00:00', 'available', 6),
  ('823e4567-e89b-12d3-a456-426614174007', '2025-11-10', '08:00:00', 'available', 6),
  ('823e4567-e89b-12d3-a456-426614174007', '2025-11-11', '16:00:00', 'available', 6);

-- ===========================
-- INSERT PROMO CODES
-- ===========================
INSERT INTO promos (code, value, description, is_active, max_uses, valid_from, valid_until) VALUES
  ('SAVE50', 50.00, '50% off any experience', TRUE, 100, '2025-11-01', '2025-12-31'),
  ('SAVE20', 20.00, '20% off any experience', TRUE, 100, '2025-11-01', '2025-12-31'),
  ('WELCOME10', 10.00, '$10 off for first-time users', TRUE, 50, '2025-11-01', '2025-11-30'),
  ('VIPGOLD', 50.00, 'VIP members gold tier discount', TRUE, NULL, '2025-11-01', '2025-12-31');
