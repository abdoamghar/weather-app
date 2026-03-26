export const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

async function handleResponse(res) {
  if (!res.ok) {
    const body = await res.json().catch(() => null);
    if (res.status === 401) throw new Error('Something went wrong. Please try again later');
    if (res.status === 404) throw new Error('City not found');
    throw new Error(body?.message || 'Failed to fetch weather data');
  }
  return res.json();
}

export async function fetchWeather(city) {
  const res = await fetch(
    `${BASE_URL}/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
  );
  return handleResponse(res);
}

export async function fetchWeatherByCoords(lat, lon) {
  const res = await fetch(
    `${BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
  );
  return handleResponse(res);
}

export async function fetchForecast(city) {
  const res = await fetch(
    `${BASE_URL}/forecast?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
  );
  const data = await handleResponse(res);
  return data.list.filter((_, i) => i % 8 === 0).slice(0, 5);
}

export async function fetchForecastByCoords(lat, lon) {
  const res = await fetch(
    `${BASE_URL}/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
  );
  const data = await handleResponse(res);
  return data.list.filter((_, i) => i % 8 === 0).slice(0, 5);
}

export function getWeatherIcon(code) {
  const iconMap = {
    '01': 'sun',
    '02': 'partly-cloudy',
    '03': 'cloudy',
    '04': 'cloudy',
    '09': 'rain',
    '10': 'rain',
    '11': 'thunderstorm',
    '13': 'snow',
    '50': 'mist',
  };
  const prefix = code.slice(0, 2);
  return iconMap[prefix] || 'sun';
}

export function getBackgroundGradient(weatherId, isNight, icon) {
  if (isNight) {
    if (weatherId >= 800 && weatherId <= 802) {
      return 'linear-gradient(160deg, #0c1445 0%, #1a1050 40%, #0d0b2e 100%)';
    }
    if (weatherId > 802) {
      return 'linear-gradient(160deg, #0f172a 0%, #1e293b 40%, #0f172a 100%)';
    }
    return 'linear-gradient(160deg, #0c1445 0%, #1a1050 40%, #0d0b2e 100%)';
  }
  if (weatherId >= 200 && weatherId < 300) {
    return 'linear-gradient(160deg, #1a1a2e 0%, #2d3748 40%, #1a1a2e 100%)';
  }
  if (weatherId >= 300 && weatherId < 500) {
    return 'linear-gradient(160deg, #4a5568 0%, #5a6f8a 40%, #4a5568 100%)';
  }
  if (weatherId >= 500 && weatherId < 600) {
    return 'linear-gradient(160deg, #1e3a5f 0%, #2b5c8a 40%, #1e3a5f 100%)';
  }
  if (weatherId >= 600 && weatherId < 700) {
    return 'linear-gradient(160deg, #64748b 0%, #94a3b8 40%, #64748b 100%)';
  }
  if (weatherId >= 700 && weatherId < 800) {
    return 'linear-gradient(160deg, #576574 0%, #8395a7 40%, #576574 100%)';
  }
  if (weatherId === 800) {
    return 'linear-gradient(160deg, #0ea5e9 0%, #38bdf8 30%, #7dd3fc 60%, #0ea5e9 100%)';
  }
  if (weatherId === 801 || weatherId === 802) {
    return 'linear-gradient(160deg, #3b82f6 0%, #60a5fa 40%, #3b82f6 100%)';
  }
  if (weatherId > 802) {
    return 'linear-gradient(160deg, #64748b 0%, #94a3b8 40%, #64748b 100%)';
  }
  return 'linear-gradient(160deg, #3b82f6 0%, #8b5cf6 50%, #3b82f6 100%)';
}
