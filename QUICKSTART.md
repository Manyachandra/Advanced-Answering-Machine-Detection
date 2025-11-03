# Quick Start Guide

Get the AMD Telephony System up and running in 5 minutes!

## Prerequisites Checklist

- [ ] Node.js 18+ installed
- [ ] Python 3.11+ installed
- [ ] PostgreSQL database (local or cloud)
- [ ] Twilio account with phone number
- [ ] (Optional) Google Gemini API key
- [ ] (Optional) Upstash Redis account

## Step 1: Install Dependencies

```bash
npm install
```

## Step 2: Set Up Database

Create a PostgreSQL database and update `.env`:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/amd_db"
```

Then initialize:

```bash
npx prisma generate
npx prisma db push
```

## Step 3: Configure Environment

Create `.env` file with these variables:

```env
# Required
DATABASE_URL="postgresql://..."
BETTER_AUTH_SECRET="your-secret-key"
TWILIO_ACCOUNT_SID="AC..."
TWILIO_AUTH_TOKEN="your_token"
TWILIO_PHONE_NUMBER="+1234567890"

# Optional but recommended
GEMINI_API_KEY="your_key"
PYTHON_ML_SERVICE_URL="http://localhost:8000"
UPSTASH_REDIS_REST_URL="your_url"
UPSTASH_REDIS_REST_TOKEN="your_token"
```

## Step 4: Start Python Service

```bash
cd python-service
pip install -r requirements.txt
python app.py
```

Leave this running in a terminal.

## Step 5: Start Next.js App

```bash
npm run dev
```

Visit http://localhost:3000

## Step 6: Test

1. Sign up with an email/password
2. Navigate to dashboard
3. Enter test number: `+18007742678` (Costco voicemail)
4. Select an AMD strategy
5. Click "Dial Now"
6. Check call history for results

## Common Issues

**Database connection error:**
- Check DATABASE_URL format
- Ensure PostgreSQL is running
- Verify credentials

**Python service won't start:**
- Install Python dependencies: `pip install -r requirements.txt`
- Check Python version: `python --version` (should be 3.11+)

**Twilio errors:**
- Verify phone number format: +1XXXXXXXXXX
- Check Twilio credentials
- Ensure webhook URLs are publicly accessible (use ngrok for local dev)

**Better-Auth issues:**
- Ensure BETTER_AUTH_SECRET is set
- Check that database tables are created

## Next Steps

- Read the full README.md for detailed documentation
- Review ARCHITECTURE.md for system design
- Test all AMD strategies with different numbers
- Check call history and export to CSV

Happy calling! 🎉

