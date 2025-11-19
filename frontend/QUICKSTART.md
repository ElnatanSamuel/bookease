# ⚡ Quick Start Guide

Get up and running with BookEase in 5 minutes!

## 🚀 Installation

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Open browser
# Navigate to http://localhost:3000
```

## 🎯 First Steps

### 1. View Landing Page
- Open `http://localhost:3000`
- Explore the hero section, features, and testimonials
- Click "Get Started" or "Sign In"

### 2. Create an Account
- Click "Sign up" or navigate to `/signup`
- Choose your role: **Client**, **Staff**, or **Admin**
- Fill in your details (use any email/password)
- You'll be automatically logged in and redirected to your dashboard

### 3. Explore Dashboards

#### As a Client (`/client/dashboard`)
- View your booking statistics
- See upcoming appointments
- Browse popular services
- Book a new service

#### As Staff (`/staff/dashboard`)
- Check today's schedule
- View pending confirmations
- Manage your availability
- See client list

#### As Admin (`/admin/dashboard`)
- View revenue analytics
- Monitor booking statistics
- Check staff performance
- Analyze service popularity

## 🎨 Key Features to Try

### 1. Dark Mode
- Click the **moon/sun icon** in the topbar
- Theme preference is saved automatically

### 2. Book a Service
1. Go to **Client Dashboard**
2. Click "Book New Service"
3. Follow the 5-step process:
   - Select a service
   - Choose staff member
   - Pick date & time
   - Enter payment details
   - Confirm booking

### 3. Manage Bookings
- Navigate to **My Bookings** (Client)
- Filter by status
- Search bookings
- Cancel or reschedule

### 4. Browse Services
- Go to **Services** page
- Filter by category
- Search services
- Click "Book Now"

### 5. View Analytics (Admin)
- Check revenue charts
- View booking distribution
- Analyze top services
- Monitor staff performance

## 📱 Test Responsive Design

### Desktop View
- Full sidebar navigation
- Multi-column layouts
- Expanded charts and tables

### Tablet View (< 1024px)
- Collapsible sidebar
- 2-column grids
- Optimized spacing

### Mobile View (< 768px)
- Hamburger menu
- Single column layout
- Touch-friendly buttons
- Stacked cards

## 🎭 Test Accounts

Use these example credentials (or create your own):

```
Client Account:
Email: client@bookease.com
Password: password123
Role: Client

Staff Account:
Email: staff@bookease.com
Password: password123
Role: Staff

Admin Account:
Email: admin@bookease.com
Password: password123
Role: Admin
```

**Note:** The system uses mock authentication. Any email/password combination will work!

## 🔍 What to Explore

### UI Components
- ✅ Modern cards with hover effects
- ✅ Gradient buttons
- ✅ Status badges
- ✅ Toast notifications
- ✅ Modal dialogs
- ✅ Form inputs with icons
- ✅ Calendar pickers
- ✅ Time slot selectors

### Interactions
- ✅ Smooth animations
- ✅ Loading states
- ✅ Error handling
- ✅ Form validation
- ✅ Search and filter
- ✅ Sorting
- ✅ Pagination (ready)

### Pages Available

#### Public
- `/` - Landing page
- `/login` - Login
- `/signup` - Sign up
- `/forgot-password` - Password reset

#### Client
- `/client/dashboard` - Main dashboard
- `/client/bookings` - All bookings
- `/client/booking/new` - New booking flow
- `/client/services` - Browse services
- `/client/payments` - Payment history
- `/client/settings` - Account settings

#### Staff
- `/staff/dashboard` - Staff dashboard

#### Admin
- `/admin/dashboard` - Admin dashboard with analytics

## 🎨 Customization

### Change Colors
Edit `tailwind.config.ts`:
```typescript
colors: {
  primary: {
    500: "#0ea5e9", // Change this
  }
}
```

### Add Mock Data
Edit context files:
- Services: `src/context/BookingContext.tsx`
- Staff: `src/context/BookingContext.tsx`
- Bookings: `src/context/BookingContext.tsx`

### Modify Layout
Edit `src/components/layout/DashboardLayout.tsx`

## 🐛 Troubleshooting

### Port 3000 in use?
```bash
npm run dev -- -p 3001
```

### Styles not loading?
```bash
npm run dev
# Wait for compilation to complete
```

### TypeScript errors?
```bash
npm run lint
```

### Clear cache
```bash
rm -rf .next node_modules
npm install
npm run dev
```

## 📚 Documentation

- **Design System**: See `DESIGN_SYSTEM.md`
- **Features**: See `FEATURES.md`
- **Setup Guide**: See `SETUP_GUIDE.md`
- **README**: See `README.md`

## 🎯 Next Steps

1. **Explore all dashboards** with different roles
2. **Test the booking flow** end-to-end
3. **Try dark mode** and responsive layouts
4. **Check the code** to understand the architecture
5. **Customize** colors and content
6. **Add backend** integration (API, database)
7. **Deploy** to Vercel or your preferred platform

## 💡 Tips

- Use **Chrome DevTools** to test responsive design
- Check **Console** for any errors
- Explore **Network tab** to see data flow
- Use **React DevTools** to inspect components
- Toggle **dark mode** to see theme changes

## 🎉 You're Ready!

Start exploring the application and building amazing features!

For detailed documentation, check:
- `DESIGN_SYSTEM.md` - Complete design guidelines
- `FEATURES.md` - Full feature list
- `SETUP_GUIDE.md` - Detailed setup instructions
- `README.md` - Project overview

Happy coding! 🚀
