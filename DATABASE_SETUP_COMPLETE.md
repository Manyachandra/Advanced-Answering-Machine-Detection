# Database Setup - Complete Guide

## Current Issue
PostgreSQL database is not connected, causing "Authentication failed" error.

## Solution Options

### Option 1: Supabase (RECOMMENDED - Free & Fast) ⭐

1. Go to https://supabase.com
2. Sign up (free account)
3. Click "New Project"
4. Fill in:
   - Name: "amd-telephony"
   - Database Password: (save this!)
   - Region: Choose closest
5. Wait 2 minutes for setup
6. Go to Project Settings → Database
7. Under "Connection string", copy the URI
8. Update `.env` file:
   ```
   DATABASE_URL="postgresql://postgres.YOUR_PROJECT_REF:YOUR_PASSWORD@aws-0-us-east-1.pooler.supabase.com:6543/postgres"
   ```
9. Run: `npx prisma db push`
10. Done!

### Option 2: SQLite (Quick Test - Not for Production)

I can switch the project to use SQLite temporarily for testing, but PostgreSQL is recommended.

### Option 3: Local PostgreSQL

1. Download: https://www.postgresql.org/download/windows/
2. Install PostgreSQL
3. During install, set password for 'postgres' user
4. Open pgAdmin or command line
5. Create database:
   ```sql
   CREATE DATABASE amd_db;
   ```
6. Update `.env`:
   ```
   DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/amd_db"
   ```
7. Run: `npx prisma db push`


