import RainLightning from './RainLightning';

function Cloud({ style, className = '', opacity = 1, rainy = false }) {
  const body = rainy ? '#8893a7' : '#ffffff';   // light-grey storm cloud (clearly visible on dark sky)
  const edge = rainy ? '#cbd5e1' : '#7dd3fc';
  const edgeOp = rainy ? 0.85 : 0.5;
  return (
    <svg
      className={`absolute ${className}`}
      style={style}
      viewBox="0 0 120 60"
      opacity={opacity}
      xmlns="http://www.w3.org/2000/svg"
    >
      <g fill={body} style={{ transition: 'fill 0.6s ease' }}>
        <ellipse cx="34" cy="40" rx="30" ry="17" />
        <ellipse cx="60" cy="30" rx="27" ry="22" />
        <ellipse cx="86" cy="40" rx="26" ry="16" />
        <rect x="18" y="38" width="86" height="20" rx="10" />
      </g>
      {/* same pencil-sketch outline as the original theme cloud */}
      <path
        d="M20 52 Q10 52 12 44 Q4 34 16 30 Q18 14 38 18 Q46 6 64 12 Q84 8 86 26 Q104 26 102 42 Q106 52 92 52 Z"
        fill="none"
        stroke={edge}
        strokeWidth="1.2"
        opacity={edgeOp}
        style={{ transition: 'stroke 0.6s ease' }}
      />
    </svg>
  );
}

export default function Background({ rainy = false }) {
  return (
    <>
      <div className="fixed inset-0 -z-10 overflow-hidden">
        {/* Light sky */}
        <div
          className="absolute inset-0 bg-gradient-to-b from-sky-100 via-white to-sky-100 transition-opacity duration-700"
          style={{ opacity: rainy ? 0 : 1 }}
        />
        {/* Stormy sky (darker so the grey clouds read clearly) */}
        <div
          className="absolute inset-0 transition-opacity duration-700"
          style={{
            opacity: rainy ? 1 : 0,
            background: 'linear-gradient(to bottom, #1e293b 0%, #0b1220 55%, #020617 100%)',
          }}
        />

        {/* Soft glows — hidden in the storm */}
        <div
          className="absolute -top-40 -right-32 w-[40rem] h-[40rem] rounded-full bg-gradient-to-br from-sky-200/60 to-transparent blur-3xl transition-opacity duration-700"
          style={{ opacity: rainy ? 0 : 1 }}
        />
        <div
          className="absolute top-1/2 -left-48 w-[34rem] h-[34rem] rounded-full bg-sky-200/40 blur-3xl transition-opacity duration-700"
          style={{ opacity: rainy ? 0 : 1 }}
        />

        {/* Drifting clouds — same shape, dark storm colors when rainy */}
        <Cloud className="w-64" opacity={0.98} rainy={rainy}
          style={{ top: '10%', left: 0, filter: 'blur(1px)', animation: 'cloud-cross 60s linear infinite', animationDelay: '-8s' }} />
        <Cloud className="w-44" opacity={0.95} rainy={rainy}
          style={{ top: '22%', left: 0, filter: 'blur(1px)', animation: 'cloud-cross 44s linear infinite', animationDelay: '-25s' }} />
        <Cloud className="w-72" opacity={0.9} rainy={rainy}
          style={{ top: '48%', left: 0, filter: 'blur(2px)', animation: 'cloud-cross 78s linear infinite', animationDelay: '-50s' }} />
        <Cloud className="w-48" opacity={0.95} rainy={rainy}
          style={{ top: '66%', left: 0, filter: 'blur(1px)', animation: 'cloud-cross 52s linear infinite', animationDelay: '-15s' }} />
        <Cloud className="w-36" opacity={0.85} rainy={rainy}
          style={{ top: '82%', left: 0, filter: 'blur(1px)', animation: 'cloud-cross 66s linear infinite', animationDelay: '-38s' }} />
        <Cloud className="w-56" opacity={0.92} rainy={rainy}
          style={{ top: '34%', left: 0, filter: 'blur(1px)', animation: 'cloud-cross 70s linear infinite', animationDelay: '-60s' }} />
      </div>

      {rainy && <RainLightning />}
    </>
  );
}
