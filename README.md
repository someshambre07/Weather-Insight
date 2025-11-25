# Weather Insight

A simple weather search application with a Node.js backend and a clean frontend UI.
Users can search for any city and view current weather details.

---

## Backend Setup

1. Go to the backend folder:

   ```bash
   cd backend
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file:

   ```bash
   cp .env.example .env
   ```

4. Add your OpenWeatherMap API key in `.env`:

   ```
   OPENWEATHER_API_KEY=YOUR_API_KEY
   PORT=5000
   ```

5. Start the server:

   ```bash
   npm start
   ```

Backend runs at:
`http://localhost:5000`

---

## Frontend Setup

1. Go to the frontend folder:

   ```bash
   cd frontend
   ```

2. Open `index.html` directly in the browser
   **or** run with a static server:

   ```bash
   npx serve .
   ```

---

## API Used

OpenWeatherMap – Current Weather API
[https://openweathermap.org/current](https://openweathermap.org/current)

---

## Usage

- Start backend
- Open frontend
- Enter a city name → Weather details will appear

---

## Project Structure

```
backend/   → API server (Node.js)
frontend/  → UI (HTML, CSS, JS)
```

---

## **Important Note**

### **You MUST replace the placeholder with your own OpenWeatherMap API key inside:**

```
backend/.env
```

Without your own API key, the backend will not return weather data.

---
