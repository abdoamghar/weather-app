# Weather App

A beautiful, animated weather app built with React + Vite. Features dynamic backgrounds, glassmorphism UI, and real-time weather data.

## Features

- Dynamic animated backgrounds based on weather conditions (rain, snow, thunderstorm, clear, mist, etc.)
- Glassmorphism design with blur effects
- Custom animated SVG weather icons
- City autocomplete search with keyboard navigation
- GPS-based location detection
- 5-day weather forecast
- Responsive design for all screen sizes

## Setup

```bash
# Install dependencies
npm install

# Add your API key
cp .env.example .env
```

Edit `.env` and add your [OpenWeatherMap API key](https://openweathermap.org/api):

```
VITE_OPENWEATHER_API_KEY=your_key_here
```

```bash
# Start dev server
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Tech Stack

- React 19
- Vite
- OpenWeatherMap API
- CSS Animations
- Glassmorphism UI
