-- Add SAVE50 promo code to Supabase

INSERT INTO promos (code, value, description, is_active, max_uses, valid_from, valid_until) 
VALUES ('SAVE50', 50.00, '₹50 off any experience', TRUE, 100, '2025-11-01', '2025-12-31')
ON CONFLICT DO NOTHING;

-- Also add all promo codes if not already present
INSERT INTO promos (code, value, description, is_active, max_uses, valid_from, valid_until) 
VALUES 
  ('SAVE20', 20.00, '₹20 off any experience', TRUE, 100, '2025-11-01', '2025-12-31'),
  ('WELCOME10', 10.00, '₹10 off for first-time users', TRUE, 50, '2025-11-01', '2025-11-30'),
  ('VIPGOLD', 50.00, 'VIP members gold tier discount', TRUE, NULL, '2025-11-01', '2025-12-31')
ON CONFLICT DO NOTHING;
