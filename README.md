# 🏠 Open House Evaluator

iOS-ready mobile PWA for evaluating properties during open house tours.

## Features

- ✅ **Complete Inspection Checklist**: Electrical, roof, HVAC, foundation, water damage, floors, doors/windows
- 📊 **Smart Scoring**: Configurable dealbreakers, importance levels, auto-calculated 0-100 score
- 📸 **Photo Capture**: Take photos during tour with camera integration
- 💾 **Cloud Sync**: Supabase backend, works across devices
- 📱 **iOS PWA**: Add to home screen, works offline, native-like experience
- 🔄 **Property Comparison**: Side-by-side score comparison

## iOS Installation

1. Open Safari, go to deployed URL
2. Tap Share button → "Add to Home Screen"
3. App installs like native iOS app

## Tech Stack

- React 18 + Vite
- React Router
- Supabase (Auth + Database)
- PWA with Service Worker
- iOS-optimized UI (safe areas, touch targets)

## Quick Start

```bash
npm install
npm run dev
```

## Deploy to Vercel

```bash
npm install -g vercel
vercel --prod
```

## Supabase Setup

1. Create project at https://supabase.com
2. Run SQL from `supabase/schema.sql`
3. Add URL and anon key to `.env`

## Checklist Items

### Dealbreakers (Auto 0 score)
- Horizontal foundation cracks
- Ceiling water stains

### Important Scoring Factors
- Electrical capacity (100A/150A/200A)
- Roof age
- HVAC age
- Floors level (marble test)
- Doors/windows sticking
- Neighborhood rating

### Scoring Formula
- Base: 50 points
- New systems: +10 each
- Old/needs replacement: -5 to -15
- Dealbreakers: Instant 0
- Gut feeling: ±10 bonus

## Roadmap

- [ ] Map integration
- [ ] Export to PDF
- [ ] Share with co-buyer
- [ ] Market value estimates
