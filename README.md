# Sachin Bista Portfolio

This is a Next.js portfolio with a 3D animated frontend and a serverless contact API.

## Features
- Animated Three.js background
- Glassmorphism UI with tilt-style cards
- Project showcase from local code examples
- Contact API backed by MongoDB
- Vercel deployment ready with `vercel.json`

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Create `.env.local` with:
   ```bash
   MONGODB_URI=your_mongodb_connection_string
   ```
3. Run locally:
   ```bash
   npm run dev
   ```

## Deploy to Vercel
- Push this repository to GitHub.
- Connect it to Vercel.
- Add the environment variable `MONGODB_URI` in Vercel dashboard.
- Vercel will build using `next build` and serve the app.

## Photo asset
Place your profile photo at `public/profile.jpg`. The app will show a placeholder graphic if the photo is missing.
