# Environment Setup Guide

## Overview

BookIt uses environment files for configuration. We have two types:

### 1. `.env` - Template/Example File
- **Committed to Git**: ✅ YES
- **Purpose**: Shows what variables are needed
- **Location**: 
  - `backend/.env` (template)
  - `frontend/.env` (template)
- **Usage**: Reference only - DO NOT edit with real credentials

### 2. `.env.local` - Local Development File
- **Committed to Git**: ❌ NO (in .gitignore)
- **Purpose**: Your actual local development credentials
- **Location**:
  - `backend/.env.local` (local Supabase credentials)
  - `frontend/.env.local` (local API URL)
- **Usage**: Edit with your real credentials

## Setup Steps

### Backend Setup

1. Copy `backend/.env.example` to `backend/.env` (already done)
2. Create `backend/.env.local` with your Supabase credentials:

```bash
cd backend
# Edit .env.local with your Supabase keys
nano .env.local
```

Edit these lines with your actual Supabase credentials:
```env
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your-actual-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-actual-service-role-key
```

### Frontend Setup

1. The `.env.local` is already created with the correct local API URL
2. No changes needed for local development (already points to `http://localhost:3000/api`)

## How It Works

1. **Node.js/Vite loads environment files in this order:**
   - `.env.local` (takes priority - your local secrets)
   - `.env` (fallback - safe defaults/templates)

2. **GitHub/Version Control:**
   - ✅ `.env` files ARE committed (safe templates)
   - ❌ `.env.local` files are NOT committed (protected by .gitignore)

3. **Team Collaboration:**
   - Everyone clones the repo and gets `.env` templates
   - Each developer creates their own `.env.local` with their credentials
   - No secrets are ever shared in Git!

## Production Deployment

For production/hosting platforms (Vercel, Railway, Render):

1. Don't use `.env.local` files
2. Set environment variables directly in the platform's dashboard:
   - Vercel: Settings > Environment Variables
   - Railway: Variables tab
   - Render: Environment section

Example production variables:
```
SUPABASE_URL=https://prod-project.supabase.co
SUPABASE_ANON_KEY=prod-anon-key
SUPABASE_SERVICE_ROLE_KEY=prod-service-role-key
VITE_API_URL=https://api.bookit.com/api
NODE_ENV=production
```

## Accessing Variables in Code

### Frontend (React/Vite)
```typescript
const apiUrl = import.meta.env.VITE_API_URL;
// Only VITE_ prefixed variables are exposed to frontend
```

### Backend (Node.js)
```typescript
const supabaseUrl = process.env.SUPABASE_URL;
const port = process.env.PORT || 3000;
```

## Security Best Practices

1. ✅ Keep `.env.local` secret - never commit it
2. ✅ Use `.env` for safe template values only
3. ✅ Rotate keys periodically
4. ✅ Use different keys for dev/staging/production
5. ✅ Never log or expose environment variables
6. ✅ Use service role key only on backend (never frontend)

## Troubleshooting

### Variables not loading?
- Check file is named correctly: `.env.local` (not `.env.local.txt`)
- Restart dev server: `npm run dev`
- Check file is in the correct directory

### Environment variables are undefined?
- Frontend: Variable must start with `VITE_` (e.g., `VITE_API_URL`)
- Backend: Any variable name works (e.g., `SUPABASE_URL`)
- Verify variable exists in `.env.local`

### Git still tracking .env.local?
```bash
git rm --cached backend/.env.local frontend/.env.local
git commit -m "Stop tracking env.local files"
```

---

**Summary**: Always use `.env.local` for your actual credentials during development, and commit only the `.env` template files to Git! 🔒
