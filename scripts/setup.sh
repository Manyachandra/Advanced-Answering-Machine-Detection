#!/bin/bash

# Setup script for AMD Telephony System

echo "🚀 Setting up AMD Telephony System..."

# Check Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

echo "✅ Node.js found: $(node --version)"

# Check Python
if ! command -v python3 &> /dev/null; then
    echo "❌ Python 3 is not installed. Please install Python 3.11+ first."
    exit 1
fi

echo "✅ Python found: $(python3 --version)"

# Install Node dependencies
echo "📦 Installing Node.js dependencies..."
npm install

# Generate Prisma client
echo "🔧 Generating Prisma client..."
npx prisma generate

# Check if .env exists
if [ ! -f .env ]; then
    echo "⚠️  .env file not found. Please create one based on .env.example"
    echo "   Copy the example: cp .env.example .env"
    echo "   Then update with your credentials."
fi

# Setup Python service
echo "🐍 Setting up Python ML service..."
cd python-service
if [ ! -d "venv" ]; then
    python3 -m venv venv
fi
source venv/bin/activate
pip install -r requirements.txt
deactivate
cd ..

echo ""
echo "✅ Setup complete!"
echo ""
echo "Next steps:"
echo "1. Update .env with your credentials"
echo "2. Run database migrations: npx prisma db push"
echo "3. Start Python service: cd python-service && source venv/bin/activate && python app.py"
echo "4. Start Next.js app: npm run dev"
echo ""
echo "Visit http://localhost:3000 to get started!"

