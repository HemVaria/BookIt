#!/bin/bash
# Quick Setup Script for BookIt Backend

echo "🚀 BookIt Backend - Quick Setup"
echo "================================"

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 16+"
    exit 1
fi

echo "✅ Node.js version: $(node -v)"

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Create .env file
if [ ! -f .env ]; then
    echo "📝 Creating .env file from .env.example..."
    cp .env.example .env
    echo "⚠️  Please update .env with your Supabase credentials"
else
    echo "✅ .env file already exists"
fi

echo ""
echo "📝 Next steps:"
echo "1. Update .env with your Supabase credentials"
echo "2. Run 'npm run dev' to start the development server"
echo "3. Set up database schema in Supabase (see README.md)"
echo "4. Run 'npm run seed' to populate sample data"
echo ""
echo "📚 For detailed setup instructions, see README.md"
