# BookIt Backend - Node.js + Supabase

A full-featured REST API backend for the BookIt travel experiences booking application, built with Express.js and Supabase (PostgreSQL).

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Setup & Installation](#setup--installation)
- [Database Setup](#database-setup)
- [API Endpoints](#api-endpoints)
- [Request/Response Examples](#requestresponse-examples)
- [Deployment](#deployment)
- [Troubleshooting](#troubleshooting)

---

## ✨ Features

- ✅ **Full CRUD Operations** for experiences, slots, and bookings
- ✅ **Double-Booking Prevention** - ensures no overbooking of slots
- ✅ **Promo Code Validation** - supports discount codes with usage tracking
- ✅ **Request Validation** - Joi schema validation for all inputs
- ✅ **Error Handling** - comprehensive error responses
- ✅ **Row-Level Security** - Supabase RLS policies enabled
- ✅ **CORS Enabled** - ready for frontend integration
- ✅ **Seed Data** - sample experiences and bookings included
- ✅ **TypeScript** - type-safe backend code
- ✅ **Deployment Ready** - compatible with Vercel, Railway, Render, etc.

---

## 🛠 Tech Stack

- **Runtime**: Node.js (ESM modules)
- **Framework**: Express.js 4
- **Database**: Supabase (PostgreSQL)
- **Language**: TypeScript
- **Validation**: Joi
- **CORS**: cors package
- **Environment**: dotenv

---

## 📁 Project Structure

```
backend/
├── src/
│   ├── config/
│   │   └── supabase.ts          # Supabase client initialization
│   ├── routes/
│   │   ├── experiences.ts       # Experience endpoints
│   │   ├── bookings.ts          # Booking endpoints
│   │   └── promos.ts            # Promo code endpoints
│   ├── validation/
│   │   ├── bookingValidation.ts # Booking schema validation
│   │   └── promoValidation.ts   # Promo schema validation
│   ├── database/
│   │   ├── schema.sql           # Database schema (tables, RLS)
│   │   └── seed.sql             # Sample data
│   ├── scripts/
│   │   └── seed.ts              # TypeScript seed script
│   └── server.ts                # Main server file
├── package.json
├── tsconfig.json
├── .env.example
└── README.md
```

---

## 🚀 Setup & Installation

### Prerequisites

- Node.js 16+ and npm/yarn/bun
- Supabase account (free tier available at https://supabase.com)
- Git

### 1. Clone and Install

```bash
cd backend
npm install
```

### 2. Create Supabase Project

1. Go to https://supabase.com and create a new project
2. Copy your project URL and API keys from Settings > API

### 3. Configure Environment Variables

```bash
cp .env.example .env
```

Edit `.env` with your Supabase credentials:

```env
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
PORT=3000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

### 4. Setup Database

#### Option A: Using Supabase Dashboard (Recommended for beginners)

1. Go to SQL Editor in your Supabase dashboard
2. Copy contents of `src/database/schema.sql`
3. Paste and run in SQL editor
4. Run `src/database/seed.sql` to add sample data

#### Option B: Using CLI

```bash
# If you have Supabase CLI installed
supabase db push --db-url "postgresql://user:password@host:port/db"
```

### 5. Run Development Server

```bash
npm run dev
```

Server will start at `http://localhost:3000`

### 6. Seed Database (Optional)

```bash
npm run seed
```

---

## 🗄 Database Setup

### Tables Created

#### 1. **experiences**
Stores all available experiences for booking.

```sql
- id (UUID, PK)
- name (VARCHAR 255)
- description (TEXT)
- image_url (VARCHAR 500)
- price (DECIMAL 10,2)
- location (VARCHAR 255)
- duration_minutes (INT)
- max_participants (INT)
- category (VARCHAR 100)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)
```

#### 2. **slots**
Available time slots for each experience.

```sql
- id (UUID, PK)
- experience_id (UUID, FK → experiences)
- date (DATE)
- time (TIME)
- status (VARCHAR: 'available' | 'booked')
- capacity (INT, default: 1)
- booked_count (INT, default: 0)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)
UNIQUE(experience_id, date, time)
```

#### 3. **bookings**
User bookings for experiences.

```sql
- id (UUID, PK)
- user_name (VARCHAR 100)
- user_contact (VARCHAR 255, typically email)
- experience_id (UUID, FK)
- slot_id (UUID, FK)
- promo_code (VARCHAR 50)
- promo_discount (DECIMAL 5,2)
- status (VARCHAR: 'confirmed' | 'cancelled' | 'completed')
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)
UNIQUE(slot_id, user_contact) - prevents user from booking same slot twice
```

#### 4. **promos**
Promotional codes for discounts.

```sql
- id (UUID, PK)
- code (VARCHAR 50, UNIQUE)
- value (DECIMAL 5,2) - discount amount
- description (TEXT)
- is_active (BOOLEAN)
- max_uses (INT, nullable)
- current_uses (INT)
- valid_from (DATE)
- valid_until (DATE)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)
```

### Indexes Created

Optimal indexes on frequently queried columns for performance:
- `slots(experience_id, date, status)`
- `bookings(experience_id, slot_id, user_contact, status)`
- `promos(code, is_active)`

---

## 📡 API Endpoints

### Base URL
```
http://localhost:3000/api
```

### 1. Experiences

#### GET /experiences
Fetch all experiences.

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "123e4567-e89b-12d3-a456-426614174000",
      "name": "Sunset Hiking Adventure",
      "description": "Experience breathtaking views...",
      "image_url": "https://...",
      "price": 79.99,
      "location": "Rocky Mountains",
      "duration_minutes": 180,
      "max_participants": 10,
      "category": "adventure"
    }
  ],
  "count": 5
}
```

#### GET /experiences/:id
Get details of a specific experience with available slots.

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "123e4567-e89b-12d3-a456-426614174000",
    "name": "Sunset Hiking Adventure",
    "price": 79.99,
    "slots": [
      {
        "id": "523e4567-e89b-12d3-a456-426614174100",
        "date": "2025-11-10",
        "time": "16:00:00",
        "status": "available",
        "capacity": 10,
        "booked_count": 0
      }
    ]
  }
}
```

#### GET /experiences/:id/slots?date=2025-11-10&status=available
Get slots for an experience with optional filtering.

**Query Parameters:**
- `date` (optional): Filter by specific date (YYYY-MM-DD)
- `status` (optional): Filter by status ('available' or 'booked')

---

### 2. Bookings

#### POST /bookings
Create a new booking.

**Request:**
```json
{
  "user_name": "John Doe",
  "user_contact": "john@example.com",
  "experience_id": "123e4567-e89b-12d3-a456-426614174000",
  "slot_id": "523e4567-e89b-12d3-a456-426614174100",
  "promo_code": "SAVE20"
}
```

**Response (Success - 201):**
```json
{
  "success": true,
  "message": "Booking confirmed successfully",
  "data": {
    "booking": {
      "id": "b23e4567-e89b-12d3-a456-426614174601",
      "user_name": "John Doe",
      "user_contact": "john@example.com",
      "experience_id": "123e4567-e89b-12d3-a456-426614174000",
      "slot_id": "523e4567-e89b-12d3-a456-426614174100",
      "promo_code": "SAVE20",
      "promo_discount": 20,
      "status": "confirmed",
      "created_at": "2025-11-01T10:30:00Z"
    },
    "experience": {
      "name": "Sunset Hiking Adventure",
      "price": 79.99
    },
    "promo_discount": 20
  }
}
```

**Response (Error - Slot Already Booked):**
```json
{
  "success": false,
  "error": "Slot is not available",
  "details": "Current status: booked"
}
```

**Response (Error - Double Booking):**
```json
{
  "success": false,
  "error": "This slot has already been booked"
}
```

**Response (Error - Invalid Promo):**
```json
{
  "success": false,
  "error": "Invalid or inactive promo code"
}
```

#### GET /bookings/:id
Get booking details.

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "b23e4567-e89b-12d3-a456-426614174601",
    "user_name": "John Doe",
    "user_contact": "john@example.com",
    "experience_id": "123e4567-e89b-12d3-a456-426614174000",
    "slot_id": "523e4567-e89b-12d3-a456-426614174100",
    "promo_code": "SAVE20",
    "promo_discount": 20,
    "status": "confirmed",
    "experiences": {
      "name": "Sunset Hiking Adventure",
      "price": 79.99
    },
    "slots": {
      "date": "2025-11-10",
      "time": "16:00:00"
    }
  }
}
```

#### GET /bookings?user_contact=john@example.com&status=confirmed
Get bookings with optional filters.

**Query Parameters:**
- `user_contact` (optional): Filter by user email
- `status` (optional): Filter by status
- `experience_id` (optional): Filter by experience

#### PUT /bookings/:id/cancel
Cancel a booking.

**Response:**
```json
{
  "success": true,
  "message": "Booking cancelled successfully"
}
```

---

### 3. Promo Codes

#### POST /promos/validate
Validate a promo code.

**Request:**
```json
{
  "code": "SAVE20"
}
```

**Response (Success):**
```json
{
  "success": true,
  "data": {
    "code": "SAVE20",
    "value": 20,
    "description": "20% off any experience"
  }
}
```

**Response (Invalid):**
```json
{
  "success": false,
  "error": "Promo code not found"
}
```

#### GET /promos
Get all active promo codes.

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "a23e4567-e89b-12d3-a456-426614174001",
      "code": "SAVE20",
      "value": 20,
      "description": "20% off any experience",
      "is_active": true,
      "valid_from": "2025-11-01",
      "valid_until": "2025-12-31"
    }
  ],
  "count": 3
}
```

---

## 📝 Request/Response Examples

### Example 1: Complete Booking Flow

**Step 1: Get all experiences**
```bash
curl http://localhost:3000/api/experiences
```

**Step 2: Get experience details with slots**
```bash
curl http://localhost:3000/api/experiences/123e4567-e89b-12d3-a456-426614174000
```

**Step 3: Validate promo code**
```bash
curl -X POST http://localhost:3000/api/promos/validate \
  -H "Content-Type: application/json" \
  -d '{"code": "SAVE20"}'
```

**Step 4: Create booking**
```bash
curl -X POST http://localhost:3000/api/bookings \
  -H "Content-Type: application/json" \
  -d '{
    "user_name": "Jane Smith",
    "user_contact": "jane@example.com",
    "experience_id": "123e4567-e89b-12d3-a456-426614174000",
    "slot_id": "523e4567-e89b-12d3-a456-426614174100",
    "promo_code": "SAVE20"
  }'
```

### Example 2: Using JavaScript Fetch

```javascript
// Get experiences
const experiences = await fetch('http://localhost:3000/api/experiences').then(r => r.json());

// Validate promo
const promo = await fetch('http://localhost:3000/api/promos/validate', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ code: 'SAVE20' })
}).then(r => r.json());

// Create booking
const booking = await fetch('http://localhost:3000/api/bookings', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    user_name: 'John Doe',
    user_contact: 'john@example.com',
    experience_id: experiences.data[0].id,
    slot_id: experiences.data[0].slots[0].id,
    promo_code: 'SAVE20'
  })
}).then(r => r.json());

console.log('Booking created:', booking.data.booking);
```

---

## 🚀 Deployment

### Deploy on Vercel

```bash
# Create vercel.json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "env": {
    "SUPABASE_URL": "@supabase_url",
    "SUPABASE_ANON_KEY": "@supabase_anon_key",
    "SUPABASE_SERVICE_ROLE_KEY": "@supabase_service_role_key"
  }
}

# Deploy
vercel
```

### Deploy on Railway

```bash
# Create Procfile
web: npm run build && npm start

# Push to GitHub and connect to Railway
# Add environment variables in Railway dashboard
```

### Deploy on Render

1. Push code to GitHub
2. Create new Web Service on render.com
3. Connect GitHub repo
4. Set Build Command: `npm run build`
5. Set Start Command: `npm start`
6. Add environment variables
7. Deploy

### Environment Variables Required

Add these in your hosting platform:
```
SUPABASE_URL
SUPABASE_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY
PORT
NODE_ENV=production
FRONTEND_URL=https://your-frontend.com
```

---

## 🔒 Security Best Practices

1. **Never commit .env file** - Add to `.gitignore`
2. **Use Service Role Key sparingly** - Only for admin operations
3. **Implement Rate Limiting** - Add in production
4. **Validate all inputs** - Using Joi schemas (already implemented)
5. **Enable HTTPS** - Required for production
6. **CORS Restrictions** - Only allow trusted domains
7. **RLS Policies** - Already enabled in schema

---

## ⚠️ Troubleshooting

### Error: "SUPABASE_URL not found"
- Check `.env` file exists and has correct values
- Verify keys are copied correctly from Supabase dashboard

### Error: "Cannot connect to Supabase"
- Verify internet connection
- Check Supabase project is active
- Confirm API keys are valid

### Port Already in Use
```bash
# Change PORT in .env or use different port
PORT=3001 npm run dev
```

### Database Tables Not Found
- Run schema.sql in Supabase SQL Editor
- Verify tables appear in Tables section

### Seed Data Not Importing
```bash
# Check logs and try manually:
npm run seed
```

### CORS Errors in Frontend
- Update `FRONTEND_URL` in `.env`
- Ensure it matches frontend URL exactly

---

## 📚 Additional Resources

- [Express.js Documentation](https://expressjs.com)
- [Supabase Documentation](https://supabase.com/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)
- [Joi Validation](https://joi.dev)

---

## 📄 License

MIT

---

## 🤝 Support

For issues or questions:
1. Check the troubleshooting section
2. Review API endpoint documentation
3. Check Supabase logs in dashboard
4. Verify .env configuration
