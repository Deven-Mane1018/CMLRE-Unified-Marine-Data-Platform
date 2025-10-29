import React from 'react';

const fleetPoints = [
  { x: '30%', y: '40%', size: 5, label: 'G-14' },
  { x: '60%', y: '25%', size: 3, label: 'F-11' },
  { x: '55%', y: '65%', size: 8, label: 'H-21' },
  { x: '80%', y: '50%', size: 2, label: 'K-18' },
];

const FleetDistributionMap: React.FC = () => {
  return (
    <div className="w-full h-full bg-cod-gray-950/30 flex items-center justify-center relative overflow-hidden rounded-md">
       <svg
        className="w-full h-full"
        viewBox="0 0 200 150"
        preserveAspectRatio="xMidYMid meet"
      >
         <defs>
          <radialGradient id="mapGradient">
            <stop offset="0%" stopColor="#1E293B" />
            <stop offset="100%" stopColor="#0F172A" />
          </radialGradient>
        </defs>
        <rect width="100%" height="100%" fill="url(#mapGradient)" />

        {/* Grid lines */}
        {[...Array(5)].map((_, i) => (
          <line key={`v-${i}`} x1={(i+1)*35} y1="0" x2={(i+1)*35} y2="150" stroke="#D4AF37" strokeWidth="0.2" opacity="0.1" />
        ))}
         {[...Array(4)].map((_, i) => (
          <line key={`h-${i}`} x1="0" y1={(i+1)*35} x2="200" y2={(i+1)*35} stroke="#D4AF37" strokeWidth="0.2" opacity="0.1" />
        ))}
        
        {fleetPoints.map(p => (
            <g key={p.label} transform={`translate(${p.x}, ${p.y})`} className="cursor-pointer group">
                <circle r={p.size * 1.5} fill="#F7D070" className="opacity-30 animate-pulse" />
                <circle r={p.size} fill="#F7D070" />
                 <text
                    y={-p.size-2}
                    textAnchor="middle"
                    className="text-[6px] fill-gold-400 font-bold opacity-0 group-hover:opacity-100 transition-opacity"
                >
                    {p.size} Vessels
                </text>
            </g>
        ))}
      </svg>
    </div>
  );
};

export default FleetDistributionMap;