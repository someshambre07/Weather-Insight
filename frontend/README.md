# Finfactor Weather Search - Frontend

Simple vanilla HTML/CSS/JavaScript SPA that consumes the backend weather service.

## Features

- Search current weather by city name
- Displays:
  - Current temperature, feels-like, min/max
  - Weather icon and description
  - Humidity, pressure, visibility, clouds
  - Wind speed, direction, gust
  - Sunrise, sunset and local time
  - Whether the data came from cache or a fresh API call

## Running locally

1. Start the backend from the `backend` folder:

   ```bash
   cd ../backend
   npm start
   ```

2. Open `frontend/index.html` directly in your browser **OR** serve it using a simple static server:

   Using `npx serve` (if you have it installed):

   ```bash
   cd ../frontend
   npx serve .
   ```

3. Ensure the backend is running at `http://localhost:5000`.
