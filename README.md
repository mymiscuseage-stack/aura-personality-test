# Personality Test Hub

Production-oriented Next.js backbone for a paid personality testing platform with:

- App Router + TypeScript
- Prisma + PostgreSQL
- Auth.js-ready authentication
- Voucher and QRIS-ready payment abstractions
- Modular scoring engine
- AI interpretation service abstraction for Hermes/OpenRouter
- PDF export abstraction
- Admin dashboard skeleton

## Architecture

- `app/`: routes, pages, and API handlers
- `components/`: UI shells and admin navigation
- `lib/auth`: Auth.js configuration
- `lib/db`: Prisma client
- `lib/services`: business logic and external service abstractions
- `lib/validation`: Zod contracts for all core inputs
- `prisma/`: data model and seed placeholder

## Core route map

- `POST /api/auth/register`
- `POST /api/test/start`
- `POST /api/test/submit-answer`
- `POST /api/test/calculate`
- `POST /api/result/generate`
- `GET /api/result/[sessionId]`
- `POST /api/result/pdf`
- `POST /api/ai/follow-up`
- `POST /api/voucher/redeem`
- `POST /api/payment/create`
- `POST /api/payment/webhook`
- `GET /api/admin/users`
- `GET /api/admin/results`
- `GET /api/admin/payments`
- `POST /api/admin/vouchers`
- `GET /api/admin/logs`

## Local setup

1. Copy `.env.example` to `.env`
2. Install dependencies:
   - `npm.cmd install`
3. Generate Prisma client:
   - `npx prisma generate`
4. Run migrations:
   - `npx prisma migrate dev`
5. Start the app:
   - `npm.cmd run dev`

## Owner input still required

- Final scoring formulas per test
- Final question bank and result profiles
- Hermes/OpenRouter prompt framework and response schema
- Real QRIS provider integration contract
- Production PDF renderer choice
