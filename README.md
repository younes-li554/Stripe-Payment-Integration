# Stripe Integration (Full Phase 3)

## Setup
npm install

Create .env:
STRIPE_KEY=your_key
STRIPE_WEBHOOK_SECRET=your_secret
PORT=3000

Run:
npm start

## Endpoints

POST /api/payments
POST /api/subscriptions
GET /api/analytics
POST /webhook

## Notes
- Use Stripe test mode
- Amount in smallest unit