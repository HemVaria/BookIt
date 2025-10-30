-- ===========================
-- BOOKIT - ADD ALL 8 EXPERIENCES
-- ===========================
-- Insert additional experiences to match the frontend display

-- ===========================
-- INSERT ADDITIONAL EXPERIENCES
-- ===========================
INSERT INTO experiences (id, name, description, image_url, price, location, duration_minutes, max_participants, category)
VALUES 
  (
    '623e4567-e89b-12d3-a456-426614174005',
    'Boat Cruise',
    'Curated small-group experience. Certified guide. Safety first with gear included.',
    'https://images.unsplash.com/photo-1555909695-16bd41b00882?w=500',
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
    'https://images.unsplash.com/photo-1602088113235-229c19758e9f?w=500',
    999,
    'Manali',
    60,
    10,
    'adventure'
  ),
  (
    '823e4567-e89b-12d3-a456-426614174007',
    'Kayaking',
    'Curated small-group experience. Certified guide. Safety first with gear included.',
    'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500',
    999,
    'Udupi, Karnataka',
    180,
    6,
    'water-sports'
  )
ON CONFLICT DO NOTHING;

-- ===========================
-- INSERT SLOTS FOR NEW EXPERIENCES
-- ===========================

-- Boat Cruise slots
INSERT INTO slots (experience_id, date, time, status, capacity) VALUES
  ('623e4567-e89b-12d3-a456-426614174005', '2025-11-08', '10:00:00', 'available', 12),
  ('623e4567-e89b-12d3-a456-426614174005', '2025-11-09', '10:00:00', 'available', 12),
  ('623e4567-e89b-12d3-a456-426614174005', '2025-11-10', '10:00:00', 'available', 12),
  ('623e4567-e89b-12d3-a456-426614174005', '2025-11-12', '14:00:00', 'available', 12)
ON CONFLICT DO NOTHING;

-- Bunjee Jumping slots
INSERT INTO slots (experience_id, date, time, status, capacity) VALUES
  ('723e4567-e89b-12d3-a456-426614174006', '2025-11-07', '08:00:00', 'available', 10),
  ('723e4567-e89b-12d3-a456-426614174006', '2025-11-09', '08:00:00', 'available', 10),
  ('723e4567-e89b-12d3-a456-426614174006', '2025-11-11', '08:00:00', 'available', 10),
  ('723e4567-e89b-12d3-a456-426614174006', '2025-11-13', '15:00:00', 'available', 10)
ON CONFLICT DO NOTHING;

-- Kayaking (Udupi, Karnataka) slots
INSERT INTO slots (experience_id, date, time, status, capacity) VALUES
  ('823e4567-e89b-12d3-a456-426614174007', '2025-11-08', '08:00:00', 'available', 6),
  ('823e4567-e89b-12d3-a456-426614174007', '2025-11-09', '08:00:00', 'available', 6),
  ('823e4567-e89b-12d3-a456-426614174007', '2025-11-10', '08:00:00', 'available', 6),
  ('823e4567-e89b-12d3-a456-426614174007', '2025-11-11', '16:00:00', 'available', 6)
ON CONFLICT DO NOTHING;
