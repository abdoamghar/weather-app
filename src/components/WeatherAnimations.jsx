import { useMemo } from 'react';

export default function WeatherAnimations({ weatherId, icon }) {
  const type = useMemo(() => {
    if (weatherId >= 200 && weatherId < 300) return 'thunderstorm';
    if (weatherId >= 300 && weatherId < 400) return 'drizzle';
    if (weatherId >= 500 && weatherId < 600) return 'rain';
    if (weatherId >= 600 && weatherId < 700) return 'snow';
    if (weatherId >= 700 && weatherId < 800) return 'mist';
    if (weatherId === 800) return icon?.includes('n') ? 'clear-night' : 'clear-day';
    if (weatherId > 800) return icon?.includes('n') ? 'cloudy-night' : 'cloudy';
    return 'clear-day';
  }, [weatherId, icon]);

  const rainDrops = useMemo(() =>
    Array.from({ length: 80 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 2,
      duration: 0.6 + Math.random() * 0.5,
      height: 20 + Math.random() * 30,
      opacity: 0.3 + Math.random() * 0.4,
    })), []);

  const drizzleDrops = useMemo(() =>
    Array.from({ length: 50 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 3,
      duration: 1 + Math.random() * 0.8,
      height: 10 + Math.random() * 15,
      opacity: 0.2 + Math.random() * 0.3,
    })), []);

  const snowflakes = useMemo(() =>
    Array.from({ length: 60 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 6,
      duration: 4 + Math.random() * 5,
      size: 3 + Math.random() * 6,
      drift: -20 + Math.random() * 40,
      opacity: 0.4 + Math.random() * 0.5,
    })), []);

  const stars = useMemo(() =>
    Array.from({ length: 100 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 60,
      size: 1 + Math.random() * 3,
      delay: Math.random() * 5,
      duration: 2 + Math.random() * 3,
      opacity: 0.3 + Math.random() * 0.7,
    })), []);

  const clouds = useMemo(() =>
    Array.from({ length: 6 }, (_, i) => ({
      id: i,
      top: 5 + Math.random() * 30,
      width: 150 + Math.random() * 250,
      height: 40 + Math.random() * 60,
      delay: Math.random() * 20,
      duration: 40 + Math.random() * 40,
      opacity: 0.08 + Math.random() * 0.12,
    })), []);

  const fogLayers = useMemo(() =>
    Array.from({ length: 5 }, (_, i) => ({
      id: i,
      top: 15 + i * 18,
      delay: i * 2,
      duration: 15 + Math.random() * 10,
      opacity: 0.15 + Math.random() * 0.15,
      height: 60 + Math.random() * 80,
    })), []);

  const sunRays = useMemo(() =>
    Array.from({ length: 8 }, (_, i) => ({
      id: i,
      angle: (i * 45),
      width: 2 + Math.random() * 3,
      opacity: 0.04 + Math.random() * 0.06,
    })), []);

  const lightningStrikes = useMemo(() =>
    Array.from({ length: 3 }, (_, i) => ({
      id: i,
      left: 20 + Math.random() * 60,
      top: 10 + Math.random() * 20,
      delay: Math.random() * 6,
      duration: 5 + Math.random() * 4,
    })), []);

  const fireflies = useMemo(() =>
    Array.from({ length: 20 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      delay: Math.random() * 8,
      duration: 5 + Math.random() * 5,
      size: 2 + Math.random() * 2,
    })), []);

  return (
    <div className={`weather-animations anim-${type}`}>

      {/* === ANIMATED GRADIENT OVERLAY === */}
      <div className="gradient-overlay" />

      {/* === CLEAR DAY === */}
      {type === 'clear-day' && (
        <>
          <div className="sun-orb">
            <div className="sun-ring sun-ring-1" />
            <div className="sun-ring sun-ring-2" />
            <div className="sun-ring sun-ring-3" />
            {sunRays.map(r => (
              <div
                key={r.id}
                className="sun-ray-bg"
                style={{
                  transform: `rotate(${r.angle}deg)`,
                  width: `${r.width}px`,
                  opacity: r.opacity,
                }}
              />
            ))}
          </div>
          {clouds.slice(0, 3).map(c => (
            <div
              key={c.id}
              className="bg-cloud bg-cloud-light"
              style={{
                top: `${c.top}%`,
                width: `${c.width}px`,
                height: `${c.height}px`,
                animationDelay: `${c.delay}s`,
                animationDuration: `${c.duration}s`,
                opacity: c.opacity,
              }}
            />
          ))}
        </>
      )}

      {/* === CLEAR NIGHT === */}
      {type === 'clear-night' && (
        <>
          <div className="moon-glow">
            <div className="moon" />
          </div>
          {stars.map(s => (
            <div
              key={s.id}
              className="star"
              style={{
                left: `${s.left}%`,
                top: `${s.top}%`,
                width: `${s.size}px`,
                height: `${s.size}px`,
                animationDelay: `${s.delay}s`,
                animationDuration: `${s.duration}s`,
                '--star-opacity': s.opacity,
              }}
            />
          ))}
          {fireflies.map(f => (
            <div
              key={f.id}
              className="firefly"
              style={{
                left: `${f.left}%`,
                top: `${f.top}%`,
                animationDelay: `${f.delay}s`,
                animationDuration: `${f.duration}s`,
                width: `${f.size}px`,
                height: `${f.size}px`,
              }}
            />
          ))}
          {/* Shooting star */}
          <div className="shooting-star" />
        </>
      )}

      {/* === CLOUDY === */}
      {type === 'cloudy' && (
        <>
          {clouds.map(c => (
            <div
              key={c.id}
              className="bg-cloud"
              style={{
                top: `${c.top}%`,
                width: `${c.width}px`,
                height: `${c.height}px`,
                animationDelay: `${c.delay}s`,
                animationDuration: `${c.duration}s`,
                opacity: c.opacity + 0.05,
              }}
            />
          ))}
        </>
      )}

      {/* === CLOUDY NIGHT === */}
      {type === 'cloudy-night' && (
        <>
          <div className="moon-glow moon-glow-dim">
            <div className="moon" />
          </div>
          {stars.slice(0, 30).map(s => (
            <div
              key={s.id}
              className="star"
              style={{
                left: `${s.left}%`,
                top: `${s.top}%`,
                width: `${s.size * 0.7}px`,
                height: `${s.size * 0.7}px`,
                animationDelay: `${s.delay}s`,
                animationDuration: `${s.duration}s`,
                '--star-opacity': s.opacity * 0.5,
              }}
            />
          ))}
          {clouds.map(c => (
            <div
              key={c.id}
              className="bg-cloud bg-cloud-dark"
              style={{
                top: `${c.top}%`,
                width: `${c.width}px`,
                height: `${c.height}px`,
                animationDelay: `${c.delay}s`,
                animationDuration: `${c.duration}s`,
                opacity: c.opacity + 0.05,
              }}
            />
          ))}
        </>
      )}

      {/* === RAIN === */}
      {(type === 'rain' || type === 'drizzle') && (
        <>
          {clouds.slice(0, 4).map(c => (
            <div
              key={c.id}
              className="bg-cloud bg-cloud-rain"
              style={{
                top: `${c.top - 5}%`,
                width: `${c.width * 1.2}px`,
                height: `${c.height * 1.3}px`,
                animationDelay: `${c.delay}s`,
                animationDuration: `${c.duration}s`,
                opacity: c.opacity + 0.08,
              }}
            />
          ))}
          {(type === 'rain' ? rainDrops : drizzleDrops).map(d => (
            <div
              key={d.id}
              className="rain-streak"
              style={{
                left: `${d.left}%`,
                animationDelay: `${d.delay}s`,
                animationDuration: `${d.duration}s`,
                height: `${d.height}px`,
                opacity: d.opacity,
              }}
            />
          ))}
          {/* Rain splash effect at bottom */}
          <div className="rain-fog" />
        </>
      )}

      {/* === THUNDERSTORM === */}
      {type === 'thunderstorm' && (
        <>
          {clouds.slice(0, 5).map(c => (
            <div
              key={c.id}
              className="bg-cloud bg-cloud-storm"
              style={{
                top: `${c.top - 8}%`,
                width: `${c.width * 1.4}px`,
                height: `${c.height * 1.5}px`,
                animationDelay: `${c.delay}s`,
                animationDuration: `${c.duration * 0.7}s`,
                opacity: c.opacity + 0.12,
              }}
            />
          ))}
          {rainDrops.map(d => (
            <div
              key={d.id}
              className="rain-streak rain-streak-heavy"
              style={{
                left: `${d.left}%`,
                animationDelay: `${d.delay}s`,
                animationDuration: `${d.duration * 0.8}s`,
                height: `${d.height * 1.2}px`,
                opacity: d.opacity + 0.2,
              }}
            />
          ))}
          <div className="lightning-flash" />
          {lightningStrikes.map(l => (
            <div
              key={l.id}
              className="lightning-bolt"
              style={{
                left: `${l.left}%`,
                top: `${l.top}%`,
                animationDelay: `${l.delay}s`,
                animationDuration: `${l.duration}s`,
              }}
            />
          ))}
        </>
      )}

      {/* === SNOW === */}
      {type === 'snow' && (
        <>
          {clouds.slice(0, 3).map(c => (
            <div
              key={c.id}
              className="bg-cloud bg-cloud-snow"
              style={{
                top: `${c.top - 3}%`,
                width: `${c.width * 1.1}px`,
                height: `${c.height}px`,
                animationDelay: `${c.delay}s`,
                animationDuration: `${c.duration}s`,
                opacity: c.opacity + 0.04,
              }}
            />
          ))}
          {snowflakes.map(s => (
            <div
              key={s.id}
              className="snowflake-particle"
              style={{
                left: `${s.left}%`,
                animationDelay: `${s.delay}s`,
                animationDuration: `${s.duration}s`,
                width: `${s.size}px`,
                height: `${s.size}px`,
                '--drift': `${s.drift}px`,
                opacity: s.opacity,
              }}
            />
          ))}
          <div className="snow-ground" />
        </>
      )}

      {/* === MIST / FOG === */}
      {type === 'mist' && (
        <>
          {fogLayers.map(f => (
            <div
              key={f.id}
              className="fog-layer"
              style={{
                top: `${f.top}%`,
                animationDelay: `${f.delay}s`,
                animationDuration: `${f.duration}s`,
                opacity: f.opacity,
                height: `${f.height}px`,
              }}
            />
          ))}
        </>
      )}
    </div>
  );
}
