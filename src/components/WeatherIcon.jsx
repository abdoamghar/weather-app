export default function WeatherIcon({ icon, size = 80, className = '' }) {
  const s = size;
  const icons = {
    sun: (
      <svg width={s} height={s} viewBox="0 0 100 100" className={`weather-svg ${className}`}>
        <circle cx="50" cy="50" r="22" fill="#FFD93D" className="sun-core" />
        <circle cx="50" cy="50" r="30" fill="none" stroke="#FFD93D" strokeWidth="1" opacity="0.3" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
          <line
            key={angle}
            x1="50"
            y1="50"
            x2={50 + 38 * Math.cos((angle * Math.PI) / 180)}
            y2={50 + 38 * Math.sin((angle * Math.PI) / 180)}
            stroke="#FFD93D"
            strokeWidth="4.5"
            strokeLinecap="round"
            className="sun-ray"
            style={{ animationDelay: `${angle / 360}s` }}
          />
        ))}
      </svg>
    ),
    'partly-cloudy': (
      <svg width={s} height={s} viewBox="0 0 100 100" className={`weather-svg ${className}`}>
        <circle cx="35" cy="35" r="16" fill="#FFD93D" className="sun-core" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
          <line
            key={angle}
            x1="35"
            y1="35"
            x2={35 + 24 * Math.cos((angle * Math.PI) / 180)}
            y2={35 + 24 * Math.sin((angle * Math.PI) / 180)}
            stroke="#FFD93D"
            strokeWidth="3"
            strokeLinecap="round"
            className="sun-ray"
          />
        ))}
        <g className="cloud" style={{ transform: 'translate(10px, 10px)' }}>
          <ellipse cx="55" cy="62" rx="25" ry="15" fill="white" />
          <ellipse cx="42" cy="58" rx="16" ry="12" fill="white" />
          <ellipse cx="65" cy="56" rx="18" ry="14" fill="white" />
          <ellipse cx="52" cy="52" rx="14" ry="10" fill="white" />
        </g>
      </svg>
    ),
    cloudy: (
      <svg width={s} height={s} viewBox="0 0 100 100" className={`weather-svg ${className}`}>
        <g className="cloud">
          <ellipse cx="50" cy="58" rx="30" ry="18" fill="white" />
          <ellipse cx="32" cy="52" rx="20" ry="15" fill="white" />
          <ellipse cx="65" cy="48" rx="22" ry="16" fill="white" />
          <ellipse cx="48" cy="42" rx="18" ry="13" fill="white" />
          <ellipse cx="60" cy="56" rx="16" ry="11" fill="#f0f0f0" />
        </g>
      </svg>
    ),
    rain: (
      <svg width={s} height={s} viewBox="0 0 100 100" className={`weather-svg ${className}`}>
        <g className="cloud">
          <ellipse cx="50" cy="38" rx="28" ry="16" fill="#cbd5e1" />
          <ellipse cx="33" cy="33" rx="18" ry="13" fill="#cbd5e1" />
          <ellipse cx="64" cy="30" rx="20" ry="15" fill="#cbd5e1" />
          <ellipse cx="48" cy="26" rx="15" ry="11" fill="#e2e8f0" />
        </g>
        {[28, 42, 56, 72].map((x, i) => (
          <line
            key={x}
            x1={x}
            y1="56"
            x2={x - 6}
            y2="80"
            stroke="#60a5fa"
            strokeWidth="3.5"
            strokeLinecap="round"
            className="rain-drop"
            style={{ animationDelay: `${i * 0.2}s` }}
          />
        ))}
      </svg>
    ),
    thunderstorm: (
      <svg width={s} height={s} viewBox="0 0 100 100" className={`weather-svg ${className}`}>
        <g className="cloud">
          <ellipse cx="50" cy="33" rx="28" ry="16" fill="#94a3b8" />
          <ellipse cx="33" cy="28" rx="18" ry="13" fill="#94a3b8" />
          <ellipse cx="64" cy="25" rx="20" ry="15" fill="#94a3b8" />
          <ellipse cx="48" cy="22" rx="14" ry="10" fill="#cbd5e1" />
        </g>
        <polygon
          points="52,46 40,68 50,68 42,90 64,60 52,60 62,46"
          fill="#FBBF24"
          className="lightning"
        />
        {[28, 72].map((x, i) => (
          <line
            key={x}
            x1={x}
            y1="52"
            x2={x - 4}
            y2="74"
            stroke="#60a5fa"
            strokeWidth="3"
            strokeLinecap="round"
            className="rain-drop"
            style={{ animationDelay: `${i * 0.3}s` }}
          />
        ))}
      </svg>
    ),
    snow: (
      <svg width={s} height={s} viewBox="0 0 100 100" className={`weather-svg ${className}`}>
        <g className="cloud">
          <ellipse cx="50" cy="36" rx="28" ry="16" fill="white" />
          <ellipse cx="33" cy="31" rx="18" ry="13" fill="white" />
          <ellipse cx="64" cy="28" rx="20" ry="15" fill="white" />
          <ellipse cx="48" cy="24" rx="14" ry="10" fill="#f0f0f0" />
        </g>
        {[28, 44, 56, 72].map((x, i) => (
          <circle
            key={x}
            cx={x}
            cy="58"
            r="4"
            fill="white"
            className="snowflake"
            style={{ animationDelay: `${i * 0.4}s` }}
          />
        ))}
        {[34, 50, 66].map((x, i) => (
          <circle
            key={`b${x}`}
            cx={x}
            cy="76"
            r="3"
            fill="white"
            className="snowflake"
            style={{ animationDelay: `${i * 0.3 + 0.15}s` }}
          />
        ))}
      </svg>
    ),
    mist: (
      <svg width={s} height={s} viewBox="0 0 100 100" className={`weather-svg ${className}`}>
        {[28, 40, 52, 64, 76].map((y, i) => (
          <line
            key={y}
            x1="15"
            y1={y}
            x2="85"
            y2={y}
            stroke="rgba(255,255,255,0.75)"
            strokeWidth="5"
            strokeLinecap="round"
            className="mist-line"
            style={{ animationDelay: `${i * 0.3}s` }}
          />
        ))}
      </svg>
    ),
  };

  return icons[icon] || icons.sun;
}
