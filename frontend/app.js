const API_BASE_URL = 'http://localhost:5000/api/weather';

const elements = {
  form: document.getElementById('search-form'),
  cityInput: document.getElementById('city-input'),
  loader: document.getElementById('loader'),
  statusMessage: document.getElementById('status-message'),
  resultSection: document.getElementById('result-section'),

  cityName: document.getElementById('city-name'),
  countryCode: document.getElementById('country-code'),

  tempCurrent: document.getElementById('temp-current'),
  tempFeels: document.getElementById('temp-feels'),
  tempMin: document.getElementById('temp-min'),
  tempMax: document.getElementById('temp-max'),

  weatherIcon: document.getElementById('weather-icon'),
  weatherMain: document.getElementById('weather-main'),
  weatherDesc: document.getElementById('weather-desc'),

  coordLat: document.getElementById('coord-lat'),
  coordLon: document.getElementById('coord-lon'),

  humidity: document.getElementById('humidity'),
  pressure: document.getElementById('pressure'),
  visibility: document.getElementById('visibility'),
  clouds: document.getElementById('clouds'),

  windSpeed: document.getElementById('wind-speed'),
  windDeg: document.getElementById('wind-deg'),
  windGust: document.getElementById('wind-gust'),

  sunrise: document.getElementById('sunrise'),
  sunset: document.getElementById('sunset'),
  localTime: document.getElementById('local-time'),
  dataSource: document.getElementById('data-source')
};

function showLoader(show) {
  if (show) {
    elements.loader.classList.remove('hidden');
  } else {
    elements.loader.classList.add('hidden');
  }
}

function showStatus(message, isError = false) {
  elements.statusMessage.textContent = message || '';
  elements.statusMessage.classList.toggle('error', isError);
}

function showResultSection(show) {
  elements.resultSection.classList.toggle('hidden', !show);
}

function formatTemperature(value) {
  if (value == null) return '-';
  return `${Math.round(value)}°C`;
}

function formatPercentage(value) {
  if (value == null) return '-';
  return `${value}%`;
}

function formatVisibility(meters) {
  if (meters == null) return '-';
  const km = meters / 1000;
  return `${km.toFixed(1)} km`;
}

function formatWindSpeed(speed) {
  if (speed == null) return '-';
  return `${speed} m/s`;
}

function formatDegrees(deg) {
  if (deg == null) return '-';
  return `${deg}°`;
}

function formatUnixTime(unixSeconds, timezoneOffsetSeconds) {
  if (!unixSeconds || typeof timezoneOffsetSeconds !== 'number') return '-';
  const localTimestampMs = (unixSeconds + timezoneOffsetSeconds) * 1000;
  const date = new Date(localTimestampMs);
  return date.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit'
  });
}

function formatLocalTime(dataCalculation, timezoneOffsetSeconds) {
  if (!dataCalculation || typeof timezoneOffsetSeconds !== 'number') return '-';
  const localTimestampMs = (dataCalculation + timezoneOffsetSeconds) * 1000;
  const date = new Date(localTimestampMs);
  return date.toLocaleString([], {
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit'
  });
}

function updateUI(data) {
  const {
    location,
    temperature,
    atmosphere,
    wind,
    clouds,
    weather,
    timestamps,
    meta
  } = data;

  elements.cityName.textContent = location?.city || 'Unknown city';
  elements.countryCode.textContent = location?.country || '';

  elements.tempCurrent.textContent = formatTemperature(temperature?.current);
  elements.tempFeels.textContent = `Feels like ${formatTemperature(
    temperature?.feels_like
  )}`;
  elements.tempMin.textContent = `Min: ${formatTemperature(temperature?.min)}`;
  elements.tempMax.textContent = `Max: ${formatTemperature(temperature?.max)}`;

  elements.weatherMain.textContent = weather?.main || '';
  elements.weatherDesc.textContent = weather?.description || '';

  if (weather?.icon) {
    elements.weatherIcon.src = `https://openweathermap.org/img/wn/${weather.icon}@2x.png`;
    elements.weatherIcon.classList.remove('hidden');
  } else {
    elements.weatherIcon.classList.add('hidden');
  }

  if (location?.coordinates) {
    elements.coordLat.textContent =
      location.coordinates.lat != null ? `Lat: ${location.coordinates.lat}` : '';
    elements.coordLon.textContent =
      location.coordinates.lon != null ? `Lon: ${location.coordinates.lon}` : '';
  } else {
    elements.coordLat.textContent = '';
    elements.coordLon.textContent = '';
  }

  elements.humidity.textContent = formatPercentage(atmosphere?.humidity);
  elements.pressure.textContent =
    atmosphere?.pressure != null ? `${atmosphere.pressure} hPa` : '-';
  elements.visibility.textContent = formatVisibility(atmosphere?.visibility);
  elements.clouds.textContent = formatPercentage(clouds?.coverage);

  elements.windSpeed.textContent = formatWindSpeed(wind?.speed);
  elements.windDeg.textContent = formatDegrees(wind?.degree);
  elements.windGust.textContent = wind?.gust != null ? formatWindSpeed(wind.gust) : '-';

  elements.sunrise.textContent = formatUnixTime(
    timestamps?.sunrise,
    timestamps?.timezoneOffset
  );
  elements.sunset.textContent = formatUnixTime(
    timestamps?.sunset,
    timestamps?.timezoneOffset
  );
  elements.localTime.textContent = formatLocalTime(
    timestamps?.dataCalculation,
    timestamps?.timezoneOffset
  );

  elements.dataSource.textContent =
    meta?.servedFrom === 'cache' ? 'Cached response (fast)' : 'Fresh from API';

  showResultSection(true);
}

async function fetchWeather(city) {
  const url = `${API_BASE_URL}?city=${encodeURIComponent(city)}`;

  showLoader(true);
  showStatus('Loading weather data...');
  showResultSection(false);

  try {
    const res = await fetch(url);
    const data = await res.json();

    if (!res.ok) {
      const message =
        data && data.message
          ? data.message
          : 'Failed to fetch weather data. Please try again.';
      showStatus(message, true);
      return;
    }

    updateUI(data);
    showStatus('');
  } catch (err) {
    console.error(err);
    showStatus('Network error while fetching weather data.', true);
  } finally {
    showLoader(false);
  }
}

elements.form.addEventListener('submit', (e) => {
  e.preventDefault();
  const city = elements.cityInput.value.trim();

  if (!city) {
    showStatus('Please enter a city name.', true);
    return;
  }

  fetchWeather(city);
});

// Focus input on load for convenience
window.addEventListener('DOMContentLoaded', () => {
  elements.cityInput.focus();
});
