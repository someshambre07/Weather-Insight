const express = require('express');
const axios = require('axios');
const LRUCache = require('../cache');

const router = express.Router();



const cache = new LRUCache(
  Number(process.env.CACHE_MAX_ENTRIES) || 200,
  Number(process.env.CACHE_TTL_MS) || 10 * 60 * 1000
);

const OPENWEATHER_BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

function normalizeCityName(city) {
  return city.trim().toLowerCase();
}


function mapToPublicWeather(openWeatherJson, source = 'api') {
  const {
    name,
    sys,
    coord,
    main,
    weather,
    wind,
    clouds,
    visibility,
    dt,
    timezone
  } = openWeatherJson;

  const currentWeather = weather && weather.length ? weather[0] : {};

  return {
    location: {
      city: name,
      country: sys?.country,
      coordinates: {
        lat: coord?.lat,
        lon: coord?.lon
      }
    },
    temperature: {
      current: main?.temp,
      feels_like: main?.feels_like,
      min: main?.temp_min,
      max: main?.temp_max
    },
    atmosphere: {
      humidity: main?.humidity,
      pressure: main?.pressure,
      visibility
    },
    wind: {
      speed: wind?.speed,
      degree: wind?.deg,
      gust: wind?.gust
    },
    clouds: {
      coverage: clouds?.all
    },
    weather: {
      main: currentWeather.main,
      description: currentWeather.description,
      icon: currentWeather.icon
    },
    timestamps: {
      dataCalculation: dt,
      timezoneOffset: timezone,
      sunrise: sys?.sunrise,
      sunset: sys?.sunset
    },
    meta: {
      source: 'openweathermap',
      servedFrom: source, // 'cache' or 'api'
      cachedAt: source === 'cache' ? new Date().toISOString() : null
    }
  };
}

router.get('/', async (req, res, next) => {
  try {
    const city = req.query.city;

    if (!city || !city.trim()) {
      return res.status(400).json({
        error: 'BadRequest',
        message: 'Query parameter "city" is required'
      });
    }

    const normalizedCity = normalizeCityName(city);

    // 1. Try cache
    const cached = cache.get(normalizedCity);
    if (cached) {
      return res.json(mapToPublicWeather(cached, 'cache'));
    }

    // 2. Fetch from vendor API
    const apiKey = process.env.OPENWEATHER_API_KEY;
    if (!apiKey) {
      return res.status(500).json({
        error: 'ConfigurationError',
        message: 'OPENWEATHER_API_KEY is not configured on the server'
      });
    }

    const vendorResponse = await axios.get(OPENWEATHER_BASE_URL, {
      params: {
        q: city,
        appid: apiKey,
        units: 'metric'
      }
    });

    const data = vendorResponse.data;

    // 3. Cache and return
    cache.set(normalizedCity, data);

    return res.json(mapToPublicWeather(data, 'api'));
  } catch (err) {
    if (err.response) {
      // Error from OpenWeatherMap
      if (err.response.status === 404) {
        return res.status(404).json({
          error: 'CityNotFound',
          message: 'The city you searched for was not found. Please check the spelling and try again.'
        });
      }

      return res.status(502).json({
        error: 'UpstreamError',
        message: 'Weather provider returned an error.',
        providerStatus: err.response.status,
        providerBody: err.response.data
      });
    }

    // Network or unknown error
    return next(err);
  }
});

module.exports = router;
