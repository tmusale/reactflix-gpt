# 🎬 Reactflix GPT

Reactflix GPT is a **movie browsing web app** built with **React, TailwindCSS, Firebase, Redux, and OpenAI GPT**. It fetches live movie data from **TMDB API** and integrates **AI-powered movie search** using GPT. It has email sign-in, a responsive UI and AI movie recommendations.

---

## Features

- Email and password sign up / sign in with Firebase Authentication
- Home page with an autoplaying trailer and Now Playing, Popular, Top Rated and Upcoming rows
- AI movie search from a plain-language request, with search UI in English, Hindi and Spanish

## Tech stack

React (CRA), Redux Toolkit, Tailwind CSS, Firebase Auth, Vercel Functions, TMDB API, OpenAI API

## Architecture

The browser never holds the TMDB or OpenAI keys. It calls two serverless functions:

- `GET /api/tmdb` forwards an allowlist of TMDB list and video requests
- `POST /api/recommend` verifies the Firebase sign-in, applies rate limits, asks OpenAI for titles and looks them up on TMDB

## Run locally

```
npm install
cp .env.example .env   # then fill in the values
npx vercel dev
```

`npm start` alone serves only the React app, so `/api` requests fail.

## Deploy

Import the repository in Vercel and add the variables from `.env.example` under Project Settings, Environment Variables.

This product uses the TMDB API but is not endorsed or certified by TMDB.
