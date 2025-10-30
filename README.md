# BookIt - Adventure Experience Booking Platform

> A full-stack web application for booking adventure experiences with real-time slot management, promo codes, and seamless checkout.

## Visual Walkthrough

### Home Page - Browse Experiences
![Experiences Page](./public/Images/EXPERIENCES%20PAGE.png)

### Select Available Slots
![Available Slots](./public/Images/AVAILABLE_SLOTS.png)

### Apply Promo Codes
![Promo Validator](./public/Images/PROMO%20VALIDATOR.png)

### Booking Confirmation
![Booking Confirm Page](./public/Images/BOOKING%20CONFIRM%20PAGE.png)

### Database - Supabase Integration
![Supabase Table](./public/Images/SUPABASE_TABLE.png)

### Frontend Server Running
![Frontend Server Terminal](./public/Images/FRONTEND%20SERVER%20TERMINAL.png)

### Backend Server Running
![Backend Server Terminal](./public/Images/BACKEND%20SERVER%20TERMINAL.png)

## Features
- Browse 8 Unique Experiences
- Real-Time Slot Availability
- Easy Booking Process
- Promo Code Support (SAVE50, SAVE20, WELCOME10, VIPGOLD)
- Instant Confirmation
- Offline Support
- Responsive Design

## Quick Start

1. Clone: `git clone <YOUR_REPO_URL>`
2. Install: `npm install`
3. Frontend: `npm run dev` (port 8080)
4. Backend: `cd backend && npm install && npm run dev` (port 3000)
5. Database: Run `sql/01-SETUP_DATABASE.sql` in Supabase

## Available Experiences

| Experience | Location | Price | Duration | Category |
|---|---|---|---|---|
| Kayaking | Udupi | 999 | 3h | Water Sports |
| Nandi Hills | Bangalore | 899 | 4h | Adventure |
| Coffee Trail | Coorg | 1,299 | 6h | Culinary |
| Scuba Diving | Paradise Beach | 2,999 | 6h | Water Sports |
| Wine Tasting | Wine Valley | 1,599 | 4h | Culinary |
| Boat Cruise | Sunderban | 999 | 3h | Water Sports |
| Bunjee Jumping | Manali | 999 | 1h | Adventure |
| Kayaking KN | Udupi, KN | 999 | 3h | Water Sports |

## Promo Codes

| Code | Discount | Description |
|---|---|---|
| SAVE50 | 50 | Best value |
| SAVE20 | 20 | Standard |
| WELCOME10 | 10 | New users |
| VIPGOLD | 50 | VIP members |

## Tech Stack

**Frontend**: Vite + React 18 + TypeScript + Tailwind CSS + shadcn-ui
**Backend**: Node.js + Express + TypeScript + Supabase
**Database**: PostgreSQL (Supabase)

## Project Structure

- `src/` - React frontend
- `backend/` - Express backend
- `sql/` - Database SQL files
- `public/Images/` - Screenshots

## API Endpoints

- `GET /api/experiences` - Get all experiences
- `POST /api/bookings` - Create booking
- `POST /api/promos/validate` - Validate promo code

## Database Schema

- **experiences** - Experience listings
- **slots** - Available time slots
- **bookings** - Customer bookings
- **promos** - Discount codes

## Deployment

- Frontend: Vercel, Netlify, Railway
- Backend: Vercel, Railway, Render

## Setup Instructions

### Prerequisites
- Node.js 16+
- npm or yarn
- Supabase account (free tier)
- Git

### Frontend Setup
```bash
git clone <YOUR_REPO_URL>
cd bookit
npm install
npm run dev
```
Access at: `http://localhost:8080`

### Backend Setup
```bash
cd backend
npm install
cp .env.example .env
```

Add to `.env`:
```env
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your-key
SUPABASE_SERVICE_ROLE_KEY=your-key
PORT=3000
FRONTEND_URL=http://localhost:8080
```

Start backend:
```bash
npm run dev
```
Access at: `http://localhost:3000/api`

### Database Setup
1. Go to Supabase dashboard
2. SQL Editor → Copy `sql/01-SETUP_DATABASE.sql` 
3. Paste & Run
4. (Optional) Run `sql/02-UPDATE_IMAGES.sql`

## Features in Detail

### User Experience
- **8 Unique Experiences**: Kayaking, Scuba Diving, Wine Tasting, Bunjee Jumping, etc.
- **Real-Time Slots**: See availability instantly
- **Smart Promo Code System**: Validate codes and get instant discounts
- **Secure Booking**: Protected with validation and error handling
- **Offline Mode**: Works without internet
- **Responsive UI**: Mobile, tablet, desktop ready

### Technical Features
- **Full TypeScript**: Type-safe entire stack
- **UUID Security**: Collision-resistant IDs
- **Row Level Security**: Supabase RLS enabled
- **Fallback System**: Works with/without backend
- **Production Ready**: Easy deployment

## Detailed API Documentation

### Experiences Endpoint
```http
GET /api/experiences
```
Returns all 8 experiences with pricing, location, duration

```http
GET /api/experiences/:id
```
Returns single experience with available slots

### Bookings Endpoint
```http
POST /api/bookings
Content-Type: application/json

{
  "user_name": "John Doe",
  "user_contact": "john@example.com",
  "experience_id": "123e4567-e89b-12d3-a456-426614174000",
  "slot_id": "11111111-1111-1111-1111-111111111111",
  "promo_code": "SAVE50"
}
```

Response:
```json
{
  "id": "booking-uuid",
  "user_name": "John Doe",
  "total_price": 949,
  "status": "confirmed",
  "created_at": "2025-01-15T10:30:00Z"
}
```

### Promo Validation
```http
POST /api/promos/validate
Content-Type: application/json

{
  "code": "SAVE50"
}
```

## Database Schema Details

### experiences table
```
id (UUID PK)
name (VARCHAR 255)
description (TEXT)
image_url (VARCHAR 500)
price (DECIMAL)
location (VARCHAR 255)
duration_minutes (INT)
max_participants (INT)
category (VARCHAR 100)
created_at (TIMESTAMP)
```

### slots table
```
id (UUID PK)
experience_id (UUID FK)
date (DATE)
time (TIME)
status (VARCHAR: available/booked)
capacity (INT)
booked_count (INT)
created_at (TIMESTAMP)
```

### bookings table
```
id (UUID PK)
user_name (VARCHAR 100)
user_contact (VARCHAR 255)
experience_id (UUID FK)
slot_id (UUID FK)
promo_code (VARCHAR 50)
promo_discount (DECIMAL)
total_price (DECIMAL)
status (VARCHAR)
created_at (TIMESTAMP)
```

### promos table
```
id (UUID PK)
code (VARCHAR 50 UNIQUE)
value (DECIMAL)
description (TEXT)
is_active (BOOLEAN)
created_at (TIMESTAMP)
```

## Troubleshooting

### Port Already in Use
```bash
# Frontend
PORT=8081 npm run dev

# Backend
PORT=3001 npm run dev
```

### Module Not Found
```bash
rm -rf node_modules package-lock.json
npm install
```

### Cannot Connect to Supabase
- Check `.env` credentials
- Verify project is active
- Check API keys in Supabase dashboard

### CORS Errors
- Update `FRONTEND_URL` in backend `.env`
- Ensure it matches your frontend URL

### Bookings Not Working
- Verify backend is running
- Check database tables exist
- Review browser console for errors

## Development Workflow

1. **Create feature branch**: `git checkout -b feature/new-feature`
2. **Make changes**: Edit files
3. **Test locally**: `npm run dev` (frontend & backend)
4. **Commit**: `git commit -m "Add feature"`
5. **Push**: `git push origin feature/new-feature`
6. **Create PR**: On GitHub

## File Organization

```
bookit/
├── src/
│   ├── pages/
│   │   ├── Index.tsx (Home)
│   │   ├── ExperienceDetails.tsx
│   │   ├── Checkout.tsx
│   │   ├── Confirmation.tsx
│   │   └── NotFound.tsx
│   ├── components/
│   ├── data/
│   │   └── experiences.ts (Fallback data)
│   └── App.tsx
├── backend/
│   ├── src/
│   │   ├── routes/
│   │   ├── config/
│   │   └── server.ts
│   └── package.json
├── sql/
│   ├── 01-SETUP_DATABASE.sql
│   └── 02-UPDATE_IMAGES.sql
├── public/
│   └── Images/
│       ├── EXPERIENCES PAGE.png
│       ├── AVAILABLE_SLOTS.png
│       ├── PROMO_VALIDATOR.png
│       ├── BOOKING_CONFIRM_PAGE.png
│       ├── SUPABASE_TABLE.png
│       ├── FRONTEND_SERVER_TERMINAL.png
│       └── BACKEND_SERVER_TERMINAL.png
└── README.md
```

## Deployment Guide

### Deploy Frontend

**Vercel** (Recommended):
```bash
npm i -g vercel
vercel
```

**Netlify**:
```bash
npm run build
netlify deploy --prod --dir=dist
```

**Railway**:
- Push to GitHub
- Create project on railway.app
- Connect repo and deploy

### Deploy Backend

**Railway**:
- Add backend folder
- Set build command: `npm run build`
- Set start command: `npm start`
- Add environment variables

**Render**:
- Connect GitHub
- Create new Web Service
- Build: `npm run build`
- Start: `npm start`

## Environment Variables

**Frontend** (.env):
```
VITE_API_URL=http://localhost:3000/api
```

**Backend** (.env):
```
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your-key
SUPABASE_SERVICE_ROLE_KEY=your-key
PORT=3000
NODE_ENV=development
FRONTEND_URL=http://localhost:8080
```

## Security Considerations

- Always use `.env` for secrets
- Enable Row Level Security in Supabase
- Validate all inputs on backend
- Use HTTPS in production
- Restrict CORS to trusted domains
- Rotate API keys regularly

## Performance Tips

- Enable caching in Supabase
- Use database indexes (already set up)
- Minimize bundle size: `npm run build`
- Enable gzip compression
- Use CDN for static assets
- Optimize images

## Testing

### Frontend Tests
```bash
npm run test
```

### Backend Tests
```bash
cd backend
npm run test
```

## Contributing

1. Fork the repository
2. Create feature branch
3. Make changes
4. Test thoroughly
5. Submit PR with description

## Resources

- [React Docs](https://react.dev)
- [TypeScript Docs](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com)
- [shadcn-ui](https://ui.shadcn.com)
- [Supabase Docs](https://supabase.com/docs)
- [Express Docs](https://expressjs.com)

## Support

For issues:
1. Check troubleshooting section
2. Review console errors
3. Check Supabase logs
4. Verify `.env` configuration
5. Create GitHub issue

## License

MIT - Free to use and modify

---

**Built with ❤️ for adventure lovers | Happy Booking! 🎫✈️**
