# INFT3102 Frameworks Storefront

Final storefront project for INFT3102 Frameworks. The work evolved across three assignments, so the `Assignment3` branch represents the final version instead of three separate apps.

The runnable Next.js app lives in `inft3102_assignment1/`.

## What It Does

- Product storefront backed by Contentful CMS data
- Product listing, product detail pages, pagination, and responsive product cards
- JWT-based login flow with session cookies
- Admin dashboard for protected product management
- Role-based permissions for product editing and deletion
- Server-side API routes for Contentful delivery and management operations

## Stack

- Next.js
- React
- Chakra UI
- Contentful Delivery API
- Contentful Management API
- JSON Web Tokens

## Local Setup

```bash
cd inft3102_assignment1
npm install
cp .env.example .env.local
npm run dev
```

Required environment variables:

```bash
CONTENTFUL_SPACE_ID=
CONTENTFUL_ENVIRONMENT_ID=
CONTENTFUL_DELIVERY_TOKEN=
CONTENTFUL_MANAGEMENT_TOKEN=
JWT_SECRET=
```

## Notes

This is a coursework project, but the final version is structured like a real product slice: a customer storefront, protected admin tools, external CMS integration, and server-side permission checks.
