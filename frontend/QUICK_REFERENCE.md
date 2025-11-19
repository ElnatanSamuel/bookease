# 🚀 BookEase - Quick Reference Card

## ⚡ Quick Start

### Frontend
```bash
cd booking
npm install
npm run dev
```
**URL**: http://localhost:3000

### Backend
```bash
cd backend
npm install
cp .env.example .env
npx prisma generate
npx prisma migrate dev
npm run prisma:seed
npm run start:dev
```
**URL**: http://localhost:3001
**Docs**: http://localhost:3001/api/docs

## 🔑 Test Accounts

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@bookease.com | password123 |
| Staff | john@bookease.com | password123 |
| Client | sarah@example.com | password123 |

## 📁 Project Structure

```
booking/
├── src/                    # Frontend (Next.js)
│   ├── app/               # Pages
│   ├── components/        # Components
│   └── context/           # State management
├── backend/               # Backend (NestJS)
│   ├── src/              # Source code
│   ├── prisma/           # Database
│   └── .env              # Configuration
└── docs/                 # Documentation
```

## 🌐 Key URLs

| Service | URL |
|---------|-----|
| Frontend | http://localhost:3000 |
| Backend API | http://localhost:3001/api |
| API Docs | http://localhost:3001/api/docs |
| Prisma Studio | Run `npm run prisma:studio` |

## 📊 Tech Stack

### Frontend
- Next.js 14 + TypeScript
- TailwindCSS + Chakra UI
- React Context API
- Recharts

### Backend
- NestJS + TypeScript
- Prisma + PostgreSQL
- Passport JWT
- Stripe + SendGrid + Twilio

## 🔐 Environment Variables

### Frontend (.env.local)
```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api
```

### Backend (.env)
```env
DATABASE_URL="postgresql://user:pass@localhost:5432/bookease"
JWT_SECRET="your-secret-key"
STRIPE_SECRET_KEY="sk_test_..."
SENDGRID_API_KEY="SG...."
TWILIO_ACCOUNT_SID="..."
```

## 🛠️ Common Commands

### Frontend
```bash
npm run dev          # Development
npm run build        # Production build
npm run start        # Start production
npm run lint         # Lint code
```

### Backend
```bash
npm run start:dev           # Development
npm run build               # Build
npm run start:prod          # Production
npx prisma studio           # Database GUI
npx prisma migrate dev      # Run migrations
npm run prisma:seed         # Seed database
```

## 📚 API Endpoints

### Auth
- POST `/api/auth/register` - Register
- POST `/api/auth/login` - Login
- GET `/api/auth/profile` - Get profile

### Services
- GET `/api/services` - List services
- POST `/api/services` - Create (Admin)

### Bookings
- GET `/api/bookings` - List bookings
- POST `/api/bookings` - Create booking

### Payments
- POST `/api/payments/create-intent` - Create payment

### Analytics (Admin)
- GET `/api/analytics/dashboard` - Dashboard stats

## 🎯 User Roles

| Role | Access |
|------|--------|
| **CLIENT** | Book services, view own bookings, payments |
| **STAFF** | View schedule, manage availability, clients |
| **ADMIN** | Full access, analytics, user management |

## 🐛 Troubleshooting

### Frontend not loading?
- Check if dev server is running on port 3000
- Clear browser cache
- Run `npm install` again

### Backend errors?
- Check PostgreSQL is running
- Verify `.env` configuration
- Run `npx prisma generate`
- Check database connection

### Database issues?
- Reset: `npx prisma migrate reset`
- Seed: `npm run prisma:seed`
- Studio: `npx prisma studio`

## 📦 Docker Quick Start

```bash
cd backend
docker-compose up -d
```

## 🚢 Deployment

### Frontend (Vercel)
```bash
vercel deploy
```

### Backend (Heroku)
```bash
heroku create bookease-api
heroku addons:create heroku-postgresql
git push heroku main
```

## 📖 Documentation

- **Frontend**: `/README.md`, `/DESIGN_SYSTEM.md`
- **Backend**: `/backend/README.md`, `/backend/IMPLEMENTATION_GUIDE.md`
- **Full Summary**: `/FULL_PROJECT_SUMMARY.md`

## ✅ Feature Checklist

- [x] Authentication (Login, Signup, Password Reset)
- [x] Client Dashboard (6 pages)
- [x] Staff Dashboard (5 pages)
- [x] Admin Dashboard (6 pages)
- [x] Booking System with conflict detection
- [x] Payment Integration (Stripe)
- [x] Notifications (Email, SMS)
- [x] Analytics Dashboard
- [x] Dark Mode
- [x] Responsive Design
- [x] API Documentation
- [x] Database Seeding
- [x] Docker Support

## 🎉 Status

**✅ PRODUCTION READY**

---

**Need help?** Check `/FULL_PROJECT_SUMMARY.md` for complete details!
