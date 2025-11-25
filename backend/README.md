# Finfactor Weather Search - Backend

Node.js + Express backend service that wraps the OpenWeatherMap Current Weather API,
adds caching, and exposes a simple REST endpoint for the frontend.

## Features

- REST endpoint: `GET /api/weather?city=<CITY_NAME>`
- Uses [OpenWeatherMap Current Weather API](https://openweathermap.org/current)
- In-memory LRU cache with TTL:
  - Max entries configurable via `CACHE_MAX_ENTRIES`
  - TTL configurable via `CACHE_TTL_MS`
- Proper error handling:
  - 400 for missing `city`
  - 404 if city not found
  - 502 if upstream provider fails
  - 500 for internal errors
- Health check: `GET /health`

## Tech Stack

- Node.js
- Express
- Axios
- dotenv
- CORS

## Getting Started

1. Install dependencies:

   ```bash
   cd backend
   npm install
   ```

2. Create a `.env` file:

   ```bash
   cp .env.example .env
   ```

   Edit `.env` and set your OpenWeatherMap API key:

   ```env
   OPENWEATHER_API_KEY=YOUR_REAL_KEY_HERE
   ```

3. Run the server:

   ```bash
   npm start
   ```

   The service will start on `http://localhost:5000`.

4. Test the API:

   ```bash
   curl "http://localhost:5000/api/weather?city=Pune"
   ```

This backend is meant to be consumed by the frontend app in the sibling `frontend` folder.
