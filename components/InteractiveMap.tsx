import React from 'react';

const dataPoints = [
  { id: 'RV Sagar Nidhi', x: '75%', y: '45%', type: 'Oceanography', color: 'fill-blue-400' },
  { id: 'Buoy #45B', x: '70%', y: '55%', type: 'Oceanography', color: 'fill-blue-400' },
  { id: 'FV Amrita', x: '65%', y: '30%', type: 'Fisheries', color: 'fill-green-400' },
  { id: 'eDNA Swab #12', x: '82%', y: '65%', type: 'Molecular', color: 'fill-purple-400' },
  { id: 'RV Sagar Kanya', x: '60%', y: '75%', type: 'Oceanography', color: 'fill-blue-400' },
];

const MapPoint: React.FC<{ point: typeof dataPoints[0] }> = ({ point }) => (
  <g transform={`translate(${point.x}, ${point.y})`} className="cursor-pointer group">
    <circle r="8" className={`${point.color} opacity-20 animate-pulse`} />
    <circle r="4" className={point.color} />
    <text
      y="-12"
      textAnchor="middle"
      className="text-[8px] fill-slate-200 font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300"
    >
      {point.id}
    </text>
    <text
      y="18"
      textAnchor="middle"
      className="text-[7px] fill-slate-400 font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300"
    >
      {point.type}
    </text>
  </g>
);


const InteractiveMap: React.FC = () => {
  return (
    <div className="w-full h-full bg-cod-gray-950/50 flex items-center justify-center relative overflow-hidden">
      <svg
        className="w-full h-full"
        viewBox="0 0 500 500"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <radialGradient id="oceanGradient">
            <stop offset="0%" stopColor="#1E3A8A" />
            <stop offset="100%" stopColor="#1E293B" />
          </radialGradient>
        </defs>
        <rect width="100%" height="100%" fill="url(#oceanGradient)" />
        {/* Simplified path for India and Sri Lanka */}
        <path
          d="M300,100 L320,120 L330,150 L310,180 L290,220 L280,250 L250,300 L220,350 L200,380 L180,400 L150,410 L120,400 L100,380 L90,350 L100,320 L120,280 L150,250 L180,220 L210,180 L240,150 L270,120 Z"
          fill="#1A1A1A"
          stroke="#D4AF37"
          strokeWidth="1"
          opacity="0.6"
        />
         <path 
           d="M260,320 a 15,10 0 1,0 0,20 l 5,-15 z"
           fill="#1A1A1A"
           stroke="#D4AF37"
           strokeWidth="0.5"
           opacity="0.6"
         />
        <g transform="translate(100, 150) scale(1.2)">
          {dataPoints.map((point) => (
             // The points are positioned relatively inside the SVG container.
             // We adjust the translate x/y to be numbers for the transform
            <MapPoint key={point.id} point={{ ...point, x: point.x.replace('%',''), y: point.y.replace('%','') }} />
          ))}
        </g>
      </svg>
      <div className="absolute top-2 right-2 text-xs text-slate-400 bg-black/30 px-2 py-1 rounded">
        Indian EEZ - Live View
      </div>
    </div>
  );
};

export default InteractiveMap;