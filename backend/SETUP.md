# 🚀 BookEase Backend - Quick Setup Guide

## Prerequisites

- Node.js 18+ installed
- PostgreSQL 15+ installed
- npm or yarn package manager

## Step-by-Step Setup

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Setup PostgreSQL Database

```bash
# Create database
createdb bookease

# Or using psql
psql -U postgres
CREATE DATABASE bookease;
\q
```

### 3. Configure Environment Variables

```bash
# Copy example env file
cp .env.example .env

# Edit .env file with your settings
# Minimum required:
DATABASE_URL="postgresql://user:password@localhost:5432/bookease?schema=public"
JWT_SECRET="your-super-secret-key-change-this"
```

### 4. Run Database Migrations

```bash
# Generate Prisma Client
npx prisma generate

# Run migrations
npx prisma migrate dev --name init
```

### 5. Seed Database (Optional)

```bash
npm run prisma:seed
```

This creates test accounts:
- **Admin**: admin@bookease.com / password123
- **Staff**: john@bookease.com / password123
- **Client**: sarah@example.com / password123

### 6. Start Development Server

```bash
npm run start:dev
```

Server will start on http://localhost:3001

### 7. Access API Documentation

Open http://localhost:3001/api/docs for Swagger UI

## 🐳 Docker Setup (Alternative)

```bash
# Start with Docker Compose
docker-compose up -d

# Run migrations
docker-compose exec backend npx prisma migrate deploy

# View logs
docker-compose logs -f backend
```

## 🧪 Test the API

### Register a new user
```bash
curl -X POST http://localhost:3001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123",
    "name": "Test User",
    "role": "CLIENT"
  }'
```

### Login
```bash
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@bookease.com",
    "password": "password123"
  }'
```

## 📊 Database Management

```bash
# Open Prisma Studio (Database GUI)
npm run prisma:studio

# Reset database
npx prisma migrate reset

# Create new migration
npx prisma migrate dev --name your_migration_name
```

## 🔧 Development Tools

### Available Scripts

```bash
npm run start:dev      # Start in development mode with hot reload
npm run start:debug    # Start in debug mode
npm run build          # Build for production
npm run start:prod     # Start production server
npm run lint           # Run ESLint
npm run test           # Run unit tests
npm run test:e2e       # Run end-to-end tests
npm run test:cov       # Run tests with coverage
```

## 🌐 Environment Variables Reference

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/bookease?schema=public"

# JWT
JWT_SECRET="your-secret-key"
JWT_EXPIRATION="7d"

# App
PORT=3001
NODE_ENV="development"
FRONTEND_URL="http://localhost:3000"

# Stripe (Optional - for payments)
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_PUBLISHABLE_KEY="pk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..."

# SendGrid (Optional - for emails)
SENDGRID_API_KEY="SG...."
SENDGRID_FROM_EMAIL="noreply@bookease.com"
SENDGRID_FROM_NAME="BookEase"

# Twilio (Optional - for SMS)
TWILIO_ACCOUNT_SID="..."
TWILIO_AUTH_TOKEN="..."
TWILIO_PHONE_NUMBER="+1234567890"

# Rate Limiting
THROTTLE_TTL=60
THROTTLE_LIMIT=10
```

## ✅ Verification Checklist

- [ ] PostgreSQL is running
- [ ] Dependencies installed (`npm install`)
- [ ] `.env` file configured
- [ ] Database created
- [ ] Migrations run (`npx prisma migrate dev`)
- [ ] Prisma Client generated (`npx prisma generate`)
- [ ] Server starts without errors (`npm run start:dev`)
- [ ] Swagger docs accessible (http://localhost:3001/api/docs)
- [ ] Can register and login users

## 🐛 Troubleshooting

### Database Connection Error
```
Error: Can't reach database server
```
**Solution**: Check if PostgreSQL is running and DATABASE_URL is correct

### Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::3001
```
**Solution**: Change PORT in .env or kill process using port 3001

### Prisma Client Not Generated
```
Error: Cannot find module '@prisma/client'
```
**Solution**: Run `npx prisma generate`

### Migration Errors
```
Error: Migration failed
```
**Solution**: Reset database with `npx prisma migrate reset`

## 📚 Next Steps

1. ✅ Backend is running
2. Connect frontend to backend API
3. Configure Stripe for payments
4. Set up SendGrid for emails
5. Set up Twilio for SMS
6. Deploy to production

## 🆘 Need Help?

- Check `README.md` for full documentation
- Check `IMPLEMENTATION_GUIDE.md` for code examples
- Visit http://localhost:3001/api/docs for API documentation

---

**Happy Coding! 🚀**
