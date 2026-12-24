# Reactflix GPT

A movie browsing app with AI-powered search. Describe what you feel like watching in plain language, get recommendations, and play the trailers.

**Live demo:** https://tushar-movie-finder.vercel.app

Sign up with any email to try it. This is a portfolio demo, so don't use a real password.

## Screenshots

### Home
![Home page with a featured trailer and movie rows](docs/screenshots/home.jpg)

### AI search
![AI search results for mind-bending sci-fi movies](docs/screenshots/ai-search.jpg)

### Movie page
![Movie page with trailer, rating and genres](docs/screenshots/movie.jpg)

## Features

- Email and password sign up and sign in with Firebase Authentication
- Featured trailer on the home page with pause and mute controls
- Now Playing, Top Rated, Popular and Upcoming rows
- A page for each movie with its trailer, rating, runtime, genres and overview
- AI search from a plain-language request: 20 movies by default, or the number you ask for (up to 30)
- Search screen labels in English, Hindi and Spanish
- Responsive layout for desktop and mobile

## Tech stack

React 19, Redux Toolkit, React Router, Tailwind CSS, Firebase Auth, Vercel Functions, TMDB API, OpenAI API

## Architecture

The TMDB and OpenAI keys stay on the server. The browser calls two serverless functions:

- `GET /api/tmdb` forwards only an allowlist of TMDB requests (movie lists, details and videos)
- `POST /api/recommend` verifies the Firebase sign-in, applies per-user and daily rate limits, asks OpenAI for titles and matches them on TMDB

Rate limit counts are kept in Upstash Redis when it is configured. Without it they are held in server memory, so they reset on restarts and are only approximate.

## Run locally

```
npm install
cp .env.example .env   # then fill in the values
npx vercel dev
```

`npm start` alone serves only the React app, so `/api` requests fail.

## Deploy

Import the repository in Vercel and add the variables from `.env.example` under Environment Variables. Pushes to `main` then deploy automatically.

## Credits

This product uses the TMDB API but is not endorsed or certified by TMDB.
