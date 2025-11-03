# Complete Setup Instructions

## 🔧 Manual Setup Required

Since Docker and pip are not available, follow these steps to set up everything:

### 1. Create `.env` File

Create a `.env` file in the root directory with:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/amd_db?schema=public"
BETTER_AUTH_SECRET="amd-telephony-secret-key-change-in-production-min-32-chars"
BETTER_AUTH_URL="http://localhost:3000"
NEXT_PUBLIC_BETTER_AUTH_URL="http://localhost:3000"
TWILIO_ACCOUNT_SID="your_twilio_account_sid"
TWILIO_AUTH_TOKEN="your_twilio_auth_token"
TWILIO_PHONE_NUMBER="+1234567890"
PYTHON_ML_SERVICE_URL="http://localhost:8000"
```

### 2. Set Up PostgreSQL Database

**Option A: Install PostgreSQL locally**
1. Download from https://www.postgresql.org/download/windows/
2. Install and set up a database
3. Update DATABASE_URL in .env

**Option B: Use a cloud database**
- Use services like Supabase (free tier), Railway, or Neon
- Update DATABASE_URL with the connection string

**Then run:**
```bash
npx prisma db push
```

### 3. Start Python ML Service

**If Python 3.11+ is installed:**

```bash
cd python-service

# Install dependencies
python -m pip install -r requirements.txt

# Or if pip3:
pip3 install -r requirements.txt

# Start service
python app.py
```

**If Python is not installed:**
- Install Python 3.11+ from https://www.python.org/downloads/
- Or skip this service (HuggingFace strategy won't work without it)

### 4. Verify Services Are Running

**Check ports:**
```bash
netstat -ano | findstr ":3000 :8000 :5432"
```

**Expected:**
- Port 3000: Next.js app ✅ (Already running)
- Port 8000: Python ML service (Optional)
- Port 5432: PostgreSQL (Required)

### 5. Access the Application

- **Frontend**: http://localhost:3000
- **Python API**: http://localhost:8000 (if running)
- **API Health**: http://localhost:8000/health (if Python service running)

## 🚀 Current Status

✅ **Next.js Server**: Running on port 3000  
⏳ **Database**: Needs PostgreSQL setup  
⏳ **Python Service**: Needs Python setup  
⏳ **Environment**: Need to create .env manually  

## 📋 Quick Test (Without Full Setup)

Even without database/Python, you can:
1. Visit http://localhost:3000
2. See the login page
3. (Will get errors on sign-up without database)

## 🛠️ Recommended Setup Order

1. ✅ Next.js server (Already running)
2. ⏳ Create .env file
3. ⏳ Set up PostgreSQL
4. ⏳ Run `npx prisma db push`
5. ⏳ (Optional) Set up Python service
6. ⏳ (Optional) Add Twilio credentials

## 🔍 Troubleshooting

**Can't connect to database?**
- Verify PostgreSQL is running
- Check DATABASE_URL format
- Ensure database exists

**Python service won't start?**
- Install Python 3.11+
- Install pip: `python -m ensurepip --upgrade`
- Install dependencies: `pip install -r requirements.txt`

**Twilio errors?**
- Add real Twilio credentials to .env
- App will work but calls won't function

---

**Next Steps**: Create .env file and set up PostgreSQL to enable full functionality!


