# Shohjahon & Madina — Wedding Invitation

A cinematic, premium digital wedding invitation built with React, TypeScript, Vite, Tailwind CSS, and Framer Motion.

## Quick Start

```bash
npm install
npm run dev
```

Open the URL shown in your terminal (usually `http://localhost:5173`).

## Customize Everything

Edit **`src/config/wedding.ts`** to update:

- Couple names
- Wedding date & countdown
- Story text
- Event schedule
- Venue & Google Maps link
- Dress code
- Gallery images
- RSVP settings
- Background music path

## Replace Photos

1. Add your photos to `public/images/`
2. Update image paths in `src/config/wedding.ts`

Placeholder SVGs are included. Replace with `.jpg` or `.webp` files and update the paths accordingly.

## Background Music

Add your music file to:

```
public/audio/wedding-music.mp3
```

Music starts only after the user opens the invitation (browser autoplay policy).

## RSVP Integration

The mock handler lives in `src/services/rsvp.ts`. Replace `submitRSVP()` with your Supabase, Firebase, or API call.

## Build for Production

```bash
npm run build
npm run preview
```

Deploy the `dist/` folder to Vercel, Netlify, or any static host.

## Tech Stack

- React 18 + TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- Lucide React
