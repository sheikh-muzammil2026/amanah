export function OrnamentalDivider({ light = false, center = false }) {
  return (
    <div
      aria-hidden="true"
      className={`as-orn ${light ? "as-orn-light" : ""} ${
        center ? "mx-auto flex justify-center" : ""
      }`}
    >
      <svg viewBox="0 0 200 22" fill="none">
        <line
          x1="4"
          y1="11"
          x2="78"
          y2="11"
          stroke="currentColor"
          strokeWidth="1"
          strokeOpacity="0.55"
        />
        <line
          x1="122"
          y1="11"
          x2="196"
          y2="11"
          stroke="currentColor"
          strokeWidth="1"
          strokeOpacity="0.55"
        />
        <circle cx="84" cy="11" r="2.2" fill="currentColor" />
        <circle cx="116" cy="11" r="2.2" fill="currentColor" />
        <polygon
          points="100,1 103.5,6.8 110,4.5 107.7,11 110,17.5 103.5,15.2 100,21 96.5,15.2 90,17.5 92.3,11 90,4.5 96.5,6.8"
          fill="currentColor"
        />
      </svg>
    </div>
  );
}

export function EightPointStarSvg({ className = "w-6 h-6" }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <polygon
        points="32,2 39,16 54,10 48,25 62,32 48,39 54,54 39,48 32,62 25,48 10,54 16,39 2,32 16,25 10,10 25,16"
        fill="currentColor"
      />
      <circle
        cx="32"
        cy="32"
        r="9"
        fill="none"
        stroke="#081B33"
        strokeWidth="2"
        strokeOpacity="0.35"
      />
    </svg>
  );
}

export function IslamicRosetteSvg({ className = "w-full h-full" }) {
  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <g stroke="currentColor" strokeWidth="1.2">
        <circle cx="200" cy="200" r="186" strokeDasharray="4 6" />
        <circle cx="200" cy="200" r="154" />
        <rect x="92" y="92" width="216" height="216" />
        <rect
          x="92"
          y="92"
          width="216"
          height="216"
          transform="rotate(45 200 200)"
        />
        <rect
          x="114"
          y="114"
          width="172"
          height="172"
          transform="rotate(22.5 200 200)"
          strokeOpacity="0.7"
        />
        <rect
          x="114"
          y="114"
          width="172"
          height="172"
          transform="rotate(67.5 200 200)"
          strokeOpacity="0.7"
        />
        <circle cx="200" cy="200" r="76" strokeOpacity="0.8" />
        <polygon
          points="200,140 216,174 252,162 240,198 274,214 238,224 248,260 214,246 200,280 186,246 152,260 162,224 126,214 160,198 148,162 184,174"
          strokeOpacity="0.65"
        />
      </g>
    </svg>
  );
}

export function HangingLanternSvg({ idSuffix = "1", className = "w-10 h-auto" }) {
  const glowId = `lanternGlow-${idSuffix}`;
  return (
    <svg
      viewBox="0 0 64 180"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <radialGradient id={glowId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFE7A6" stopOpacity="0.95" />
          <stop offset="55%" stopColor="#E7B653" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#C79A3E" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* Hanging Chain */}
      <line
        x1="32"
        y1="0"
        x2="32"
        y2="68"
        stroke="#E6C97F"
        strokeWidth="1.6"
        strokeDasharray="3 3"
      />
      <circle cx="32" cy="72" r="4" stroke="#E6C97F" strokeWidth="1.6" />
      {/* Lantern Dome */}
      <path
        d="M20 92 C20 80, 44 80, 44 92 Z"
        fill="#C79A3E"
        stroke="#FFE7A6"
        strokeWidth="1.2"
      />
      {/* Warm Inner Glow */}
      <circle cx="32" cy="118" r="24" fill={`url(#${glowId})`} />
      {/* Lantern Body */}
      <path
        d="M17 94 L47 94 L43 138 L21 138 Z"
        fill="#0B2340"
        fillOpacity="0.65"
        stroke="#E7B653"
        strokeWidth="1.8"
      />
      <path
        d="M24 94 L25 138 M40 94 L39 138 M32 94 L32 138"
        stroke="#FFE7A6"
        strokeWidth="1"
        strokeOpacity="0.7"
      />
      {/* Flame Core */}
      <ellipse cx="32" cy="116" rx="5.5" ry="10" fill="#FFE7A6" fillOpacity="0.9" />
      {/* Base & Finial */}
      <path
        d="M20 138 L44 138 L38 148 L26 148 Z"
        fill="#C79A3E"
        stroke="#FFE7A6"
        strokeWidth="1.1"
      />
      <path d="M32 148 L32 162" stroke="#E6C97F" strokeWidth="1.6" />
      <circle cx="32" cy="165" r="3" fill="#E6C97F" />
    </svg>
  );
}
