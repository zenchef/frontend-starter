# Frontend Starter

A minimal Next.js + TypeScript project.

## Setup

Make sure you have **Node.js >= 20** and **pnpm** installed.

```bash
git clone git@github.com:zenchef/frontend-starter.git
cd frontend-starter
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) — you should see the app running.

## Verify your setup

```bash
./check-setup.sh
```

This checks that Node, pnpm, and the dev server all work correctly.

## What's included

- Next.js 15 with App Router and TypeScript
- A mock API route at `/api/slots?date=2026-04-15` that returns restaurant availability data
- An empty `app/page.tsx` as your starting point

## API Reference

**GET** `/api/slots?date=YYYY-MM-DD`

Returns available time slots for a given date:

```json
{
  "date": "2026-04-15",
  "slots": [
    { "time": "12:00", "period": "lunch", "available": true, "covers": 4 },
    { "time": "12:30", "period": "lunch", "available": true, "covers": 2 },
    { "time": "13:00", "period": "lunch", "available": false, "covers": 0 },
    { "time": "19:00", "period": "dinner", "available": true, "covers": 6 },
    { "time": "20:00", "period": "dinner", "available": true, "covers": 2 }
  ]
}
```
