# Deployment & Testing Guide

## Local Development Setup

### Prerequisites Check

✅ Node.js v24.7.0 installed  
✅ Dependencies installed (543 packages)  
⏳ Python 3.11+ (for ML service)  
⏳ PostgreSQL database

### Step 1: Environment Configuration

Create a `.env` file in the root directory:

```env
# Database (Required)
DATABASE_URL="postgresql://user:password@localhost:5432/amd_db?schema=public"

# Better Auth (Required)
BETTER_AUTH_SECRET="your-secret-key-min-32-chars-change-in-production"
BETTER_AUTH_URL="http://localhost:3000"
NEXT_PUBLIC_BETTER_AUTH_URL="http://localhost:3000"

# Twilio (Required for making calls)
TWILIO_ACCOUNT_SID="your_twilio_account_sid"
TWILIO_AUTH_TOKEN="your_twilio_auth_token"
TWILIO_PHONE_NUMBER="+1234567890"

# Python ML Service (Optional - defaults to localhost:8000)
PYTHON_ML_SERVICE_URL="http://localhost:8000"

# Gemini API (Optional - for Gemini strategy)
GEMINI_API_KEY="your_gemini_api_key"

# Upstash Redis (Optional - for rate limiting, works without it)
UPSTASH_REDIS_REST_URL=""
UPSTASH_REDIS_REST_TOKEN=""
```

### Step 2: Database Setup

```bash
# Generate Prisma Client
npx prisma generate

# Push schema to database
npx prisma db push

# (Optional) Open Prisma Studio to view data
npx prisma studio
```

### Step 3: Start Python ML Service (Terminal 1)

```bash
cd python-service
pip install -r requirements.txt
python app.py
```

Service should start on `http://localhost:8000`

### Step 4: Start Next.js Application (Terminal 2)

```bash
npm run dev
```

Application will be available at `http://localhost:3000`

## Testing Checklist

### Authentication Tests

- [ ] Sign up with new email
- [ ] Sign in with credentials
- [ ] Access dashboard (should redirect if not authenticated)
- [ ] Logout functionality

### Dial Interface Tests

- [ ] Enter valid phone number (+1XXXXXXXXXX format)
- [ ] Select each AMD strategy
- [ ] Initiate call (requires Twilio credentials)
- [ ] View real-time status updates

### Call History Tests

- [ ] View call list
- [ ] Filter by strategy
- [ ] Filter by status (human/machine/unknown)
- [ ] Pagination works
- [ ] Export to CSV

### AMD Strategy Tests

- [ ] **Twilio Native**: Test with voicemail number (+18007742678)
- [ ] **Hugging Face**: Test with Python service running
- [ ] **Gemini**: Test with API key configured
- [ ] **Jambonz**: Requires Jambonz setup (optional)

## Production Deployment

### Option 1: Vercel (Recommended for Next.js)

1. Push code to GitHub
2. Import project in Vercel
3. Configure environment variables
4. Deploy

### Option 2: Docker Compose

```bash
# Build and start all services
docker-compose up -d

# Includes:
# - PostgreSQL database
# - Python ML service
# - Next.js app (manual build required)
```

### Option 3: Manual Deployment

1. Build Next.js app: `npm run build`
2. Start production server: `npm start`
3. Deploy Python service separately
4. Configure reverse proxy (nginx)
5. Set up PostgreSQL database
6. Configure environment variables

## Environment Variables for Production

Ensure all required variables are set:

- Database connection (use managed PostgreSQL)
- Better-Auth secret (generate secure random string)
- Twilio credentials
- Public URL for webhooks (HTTPS required)
- API keys for external services

## Monitoring & Logs

- Check application logs for errors
- Monitor database connections
- Track Twilio API usage
- Python service health: `GET http://localhost:8000/health`

## Troubleshooting

**Database connection errors:**

- Verify PostgreSQL is running
- Check DATABASE_URL format
- Ensure database exists

**Python service not starting:**

- Check Python version (3.11+)
- Install dependencies: `pip install -r requirements.txt`
- Check port 8000 is available

**Twilio call failures:**

- Verify credentials
- Check phone number format
- Ensure webhook URLs are publicly accessible (use ngrok for local)

**Better-Auth errors:**

- Check BETTER_AUTH_SECRET is set
- Verify database tables exist
- Check baseURL matches deployment URL
