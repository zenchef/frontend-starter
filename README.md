# Frontend Starter

A minimal React + TypeScript + Vite project.

## Setup

Make sure you have **Node.js >= 20** and **pnpm** installed.

```bash
git clone git@github.com:zenchef/frontend-starter.git
cd frontend-starter
pnpm install
pnpm dev
```

Open [http://localhost:5173](http://localhost:5173) — you should see the app running.

## Verify your setup

```bash
./check-setup.sh
```

This checks that Node, pnpm, and the dev server all work correctly.

## What's included

- React 19 + TypeScript + Vite
- A mock API at `/api/slots.json` that returns restaurant availability data
- An empty `src/App.tsx` as your starting point

## API Reference

**GET** `/api/slots.json`

Returns available time slots:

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
