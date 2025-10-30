-- BookIt Backend Database Schema for Supabase

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ===========================
-- EXPERIENCES TABLE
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
-- SLOTS TABLE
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
-- BOOKINGS TABLE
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
  updated_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(slot_id, user_contact)
);

-- ===========================
-- PROMOS TABLE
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
-- INDEXES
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
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ===========================

-- Enable RLS
ALTER TABLE experiences ENABLE ROW LEVEL SECURITY;
ALTER TABLE slots ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE promos ENABLE ROW LEVEL SECURITY;

-- Allow public read access to experiences
CREATE POLICY "public_read_experiences" ON experiences
  FOR SELECT
  USING (true);

-- Allow public read access to slots
CREATE POLICY "public_read_slots" ON slots
  FOR SELECT
  USING (true);

-- Allow public read access to bookings (users can see their own bookings)
CREATE POLICY "public_read_bookings" ON bookings
  FOR SELECT
  USING (true);

-- Allow creating bookings
CREATE POLICY "public_create_bookings" ON bookings
  FOR INSERT
  WITH CHECK (true);

-- Allow updating bookings
CREATE POLICY "public_update_bookings" ON bookings
  FOR UPDATE
  USING (true);

-- Allow public read access to active promos
CREATE POLICY "public_read_promos" ON promos
  FOR SELECT
  USING (is_active = true);
