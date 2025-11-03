# 🚀 Quick Database Setup Guide

## ❌ Current Issue
**Error**: "Authentication failed"  
**Cause**: PostgreSQL database is not running

## ✅ Quick Solutions

### Option 1: Supabase (Free Cloud Database) - RECOMMENDED ⭐

**Fastest way to get a database running:**

1. **Sign up**: Go to https://supabase.com (free tier available)
2. **Create project**: Click "New Project"
3. **Get connection string**:
   - Go to Project Settings → Database
   - Copy the "Connection string" (URI format)
   - It looks like: `postgresql://postgres:[PASSWORD]@db.xxx.supabase.co:5432/postgres`
4. **Update `.env` file**:
   ```env
   DATABASE_URL="postgresql://postgres:your_password@db.xxx.supabase.co:5432/postgres"
   ```
5. **Push schema**:
   ```bash
   npx prisma db push
   ```
6. **Done!** Try signing up again

### Option 2: Railway (Free Tier)

1. Go to https://railway.app
2. Create account and new PostgreSQL database
3. Copy connection string to `.env`
4. Run `npx prisma db push`

### Option 3: Neon (Free Tier)

1. Go to https://neon.tech
2. Create project
3. Get connection string
4. Update `.env` and run `npx prisma db push`

### Option 4: Local PostgreSQL

1. **Download**: https://www.postgresql.org/download/windows/
2. **Install** PostgreSQL
3. **Create database**:
   ```sql
   CREATE DATABASE amd_db;
   CREATE USER amd_user WITH PASSWORD 'amd_password';
   GRANT ALL PRIVILEGES ON DATABASE amd_db TO amd_user;
   ```
4. **Start PostgreSQL service** (Windows Service)
5. **Update `.env`** if needed
6. **Run**: `npx prisma db push`

## 🔧 After Setting Up Database

```bash
# Push the database schema
npx prisma db push

# Verify it worked (optional)
npx prisma studio
```

## ✅ Test

1. Refresh browser
2. Try signing up again
3. Should work now!

---

**Recommended**: Use Supabase - it's free, fast, and takes 2 minutes to set up!


