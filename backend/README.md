# BookEase Backend API

Complete backend for the Client Booking & Scheduling System built with **NestJS**, **Prisma ORM**, and **PostgreSQL**.

## 🚀 Features

### ✅ Authentication & Authorization
- JWT-based authentication
- Role-based access control (Admin, Staff, Client)
- Password hashing with bcrypt
- Refresh token support
- Password reset functionality

### ✅ Core Modules
1. **Users Management** - CRUD operations for all user roles
2. **Services Management** - Admin-only service CRUD
3. **Staff Management** - Staff profiles, availability, ratings
4. **Bookings System** - Complete booking lifecycle with conflict detection
5. **Payments Integration** - Stripe integration for payments
6. **Notifications** - Email (SendGrid) and SMS (Twilio)
7. **Analytics** - Revenue, bookings, and performance metrics

### ✅ Security Features
- Input validation with class-validator
- Rate limiting with @nestjs/throttler
- CORS configuration
- Environment-based configuration
- SQL injection protection (Prisma)

## 📦 Tech Stack

- **Framework**: NestJS 10
- **Database**: PostgreSQL
- **ORM**: Prisma 5
- **Authentication**: Passport JWT
- **Validation**: class-validator, class-transformer
- **Documentation**: Swagger/OpenAPI
- **Payments**: Stripe
- **Notifications**: SendGrid (Email), Twilio (SMS)

## 🛠️ Installation

```bash
# Install dependencies
npm install

# Setup environment variables
cp .env.example .env
# Edit .env with your configuration

# Generate Prisma Client
npm run prisma:generate

# Run database migrations
npm run prisma:migrate

# Seed database (optional)
npm run prisma:seed
```

## 🗄️ Database Schema

### Users Table
- id, email, password, name, phone, role, avatar, isActive
- Roles: CLIENT, STAFF, ADMIN

### Staff Table
- id, userId, bio, rating, totalRatings, specialties, isAvailable

### Services Table
- id, name, description, category, duration, price, imageUrl, isActive

### Bookings Table
- id, clientId, staffId, serviceId, date, startTime, endTime, status, notes, totalAmount
- Status: PENDING, CONFIRMED, COMPLETED, CANCELLED

### Payments Table
- id, bookingId, userId, amount, currency, status, stripePaymentId, paymentMethod
- Status: PENDING, COMPLETED, FAILED, REFUNDED

### Availability Table
- id, staffId, dayOfWeek, startTime, endTime, isActive

### Notifications Table
- id, userId, type, title, message, isRead, sentAt

### Analytics Table
- id, date, totalRevenue, totalBookings, newClients

## 🔐 Environment Variables

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/bookease"

# JWT
JWT_SECRET="your-secret-key"
JWT_EXPIRATION="7d"

# App
PORT=3001
FRONTEND_URL="http://localhost:3000"

# Stripe
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_PUBLISHABLE_KEY="pk_test_..."

# SendGrid
SENDGRID_API_KEY="SG...."
SENDGRID_FROM_EMAIL="noreply@bookease.com"

# Twilio
TWILIO_ACCOUNT_SID="..."
TWILIO_AUTH_TOKEN="..."
TWILIO_PHONE_NUMBER="+1234567890"
```

## 🚀 Running the Application

```bash
# Development
npm run start:dev

# Production build
npm run build
npm run start:prod

# Run Prisma Studio (Database GUI)
npm run prisma:studio
```

## 📚 API Documentation

Once the server is running, visit:
- **Swagger UI**: http://localhost:3001/api/docs
- **API Base URL**: http://localhost:3001/api

## 🔑 API Endpoints

### Authentication
```
POST   /api/auth/register          - Register new user
POST   /api/auth/login             - Login user
POST   /api/auth/refresh           - Refresh access token
POST   /api/auth/forgot-password   - Request password reset
POST   /api/auth/reset-password    - Reset password
GET    /api/auth/profile           - Get current user profile
```

### Users (Admin only)
```
GET    /api/users                  - Get all users
GET    /api/users/:id              - Get user by ID
PATCH  /api/users/:id              - Update user
DELETE /api/users/:id              - Delete user
```

### Services
```
GET    /api/services               - Get all services (Public)
GET    /api/services/:id           - Get service by ID
POST   /api/services               - Create service (Admin)
PATCH  /api/services/:id           - Update service (Admin)
DELETE /api/services/:id           - Delete service (Admin)
```

### Staff
```
GET    /api/staff                  - Get all staff
GET    /api/staff/:id              - Get staff by ID
POST   /api/staff                  - Create staff profile (Admin)
PATCH  /api/staff/:id              - Update staff profile
DELETE /api/staff/:id              - Delete staff (Admin)
GET    /api/staff/:id/availability - Get staff availability
POST   /api/staff/:id/availability - Set availability
```

### Bookings
```
GET    /api/bookings               - Get all bookings (filtered by role)
GET    /api/bookings/:id           - Get booking by ID
POST   /api/bookings               - Create booking
PATCH  /api/bookings/:id           - Update booking
DELETE /api/bookings/:id           - Cancel booking
GET    /api/bookings/check-availability - Check time slot availability
```

### Payments
```
POST   /api/payments/create-intent - Create Stripe payment intent
POST   /api/payments/confirm       - Confirm payment
GET    /api/payments/:id           - Get payment details
GET    /api/payments/user/:userId  - Get user payments
POST   /api/payments/webhook       - Stripe webhook handler
```

### Notifications
```
GET    /api/notifications          - Get user notifications
PATCH  /api/notifications/:id/read - Mark as read
POST   /api/notifications/send     - Send notification (Admin)
```

### Analytics (Admin only)
```
GET    /api/analytics/revenue      - Get revenue stats
GET    /api/analytics/bookings     - Get booking stats
GET    /api/analytics/staff        - Get staff performance
GET    /api/analytics/dashboard    - Get dashboard overview
```

## 🔒 Authentication Flow

1. **Register**: `POST /api/auth/register`
   ```json
   {
     "email": "user@example.com",
     "password": "password123",
     "name": "John Doe",
     "role": "CLIENT"
   }
   ```

2. **Login**: `POST /api/auth/login`
   ```json
   {
     "email": "user@example.com",
     "password": "password123"
   }
   ```
   Response:
   ```json
   {
     "access_token": "eyJhbGc...",
     "user": { ... }
   }
   ```

3. **Use Token**: Add to headers
   ```
   Authorization: Bearer eyJhbGc...
   ```

## 🎯 Role-Based Access

### CLIENT
- View and book services
- Manage own bookings
- View own payments
- Update own profile

### STAFF
- View assigned bookings
- Update booking status
- Manage availability
- View client list

### ADMIN
- Full access to all endpoints
- Manage users, staff, services
- View analytics
- System configuration

## 🧪 Testing

```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Test coverage
npm run test:cov
```

## 📦 Deployment

### Docker (Optional)

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
RUN npx prisma generate
EXPOSE 3001
CMD ["npm", "run", "start:prod"]
```

### Production Checklist
- [ ] Set strong JWT_SECRET
- [ ] Configure production DATABASE_URL
- [ ] Set up Stripe production keys
- [ ] Configure SendGrid/Twilio
- [ ] Enable HTTPS
- [ ] Set up monitoring
- [ ] Configure backups
- [ ] Set up CI/CD pipeline

## 🔧 Development

### Project Structure
```
backend/
├── prisma/
│   ├── schema.prisma
│   └── seed.ts
├── src/
│   ├── auth/
│   │   ├── auth.controller.ts
│   │   ├── auth.service.ts
│   │   ├── auth.module.ts
│   │   ├── strategies/
│   │   └── guards/
│   ├── users/
│   ├── services/
│   ├── staff/
│   ├── bookings/
│   ├── payments/
│   ├── notifications/
│   ├── analytics/
│   ├── prisma/
│   ├── app.module.ts
│   └── main.ts
├── .env
├── package.json
└── tsconfig.json
```

## 📝 License

MIT

## 👥 Support

For issues and questions, please open an issue on GitHub.

---

**Built with ❤️ using NestJS and Prisma**
