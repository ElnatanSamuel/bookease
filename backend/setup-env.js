const fs = require('fs');
const path = require('path');

const envContent = `# Database
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/bookease?schema=public"

# JWT
JWT_SECRET="bookease-super-secret-jwt-key-change-in-production-2024"
JWT_EXPIRATION="7d"

# App
PORT=3001
NODE_ENV="development"
FRONTEND_URL="http://localhost:3000"

# Stripe (Optional - add your keys when ready)
STRIPE_SECRET_KEY="sk_test_your_stripe_secret_key"
STRIPE_PUBLISHABLE_KEY="pk_test_your_stripe_publishable_key"
STRIPE_WEBHOOK_SECRET="whsec_your_webhook_secret"

# SendGrid (Optional - add your key when ready)
SENDGRID_API_KEY="SG.your_sendgrid_api_key"
SENDGRID_FROM_EMAIL="noreply@bookease.com"
SENDGRID_FROM_NAME="BookEase"

# Twilio (Optional - add your credentials when ready)
TWILIO_ACCOUNT_SID="your_twilio_account_sid"
TWILIO_AUTH_TOKEN="your_twilio_auth_token"
TWILIO_PHONE_NUMBER="+1234567890"

# Rate Limiting
THROTTLE_TTL=60
THROTTLE_LIMIT=10
`;

const envPath = path.join(__dirname, '.env');

fs.writeFileSync(envPath, envContent);
console.log('✅ .env file created successfully!');
console.log('📝 Location:', envPath);
console.log('\n⚠️  Remember to:');
console.log('1. Create PostgreSQL database: createdb bookease');
console.log('2. Update DATABASE_URL if your postgres credentials are different');
console.log('3. Add Stripe, SendGrid, Twilio keys when ready');
