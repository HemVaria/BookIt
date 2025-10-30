-- Update all experiences with correct specific image URLs
-- Run this in Supabase SQL Editor after running 01-SETUP_DATABASE.sql

-- Kayaking (Udupi) - Kayak on water
UPDATE experiences SET image_url = 'https://images.unsplash.com/photo-1511632765486-a01980e01a18' WHERE id = '123e4567-e89b-12d3-a456-426614174000';

-- Nandi Hills Sunrise - Mountain sunrise
UPDATE experiences SET image_url = 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4' WHERE id = '223e4567-e89b-12d3-a456-426614174001';

-- Coffee Trail - Coffee plantation
UPDATE experiences SET image_url = 'https://images.unsplash.com/photo-1559056199-641a0ac8b8fc' WHERE id = '323e4567-e89b-12d3-a456-426614174002';

-- Scuba Diving - Underwater
UPDATE experiences SET image_url = 'https://images.unsplash.com/photo-1544551763-46a013bb70d5' WHERE id = '423e4567-e89b-12d3-a456-426614174003';

-- Wine Tasting - Wine glasses
UPDATE experiences SET image_url = 'https://images.unsplash.com/photo-1569718776122-bf7e2aca69e4' WHERE id = '523e4567-e89b-12d3-a456-426614174004';

-- Boat Cruise - Yacht
UPDATE experiences SET image_url = 'https://images.unsplash.com/photo-1559827260-dc66d52bef19' WHERE id = '623e4567-e89b-12d3-a456-426614174005';

-- Bunjee Jumping - Action sports
UPDATE experiences SET image_url = 'https://images.unsplash.com/photo-1602088113235-229c19758e9f' WHERE id = '723e4567-e89b-12d3-a456-426614174006';

-- Kayaking - Karnataka - Kayak on water
UPDATE experiences SET image_url = 'https://images.unsplash.com/photo-1511632765486-a01980e01a18' WHERE id = '823e4567-e89b-12d3-a456-426614174007';

-- Verify the update
SELECT id, name, image_url FROM experiences ORDER BY name;
