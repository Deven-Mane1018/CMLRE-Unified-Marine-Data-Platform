import React from 'react';

const ForecastChart: React.FC = () => {
  // Dummy data for a 7-day forecast
  const data = [
    { day: 'Mon', value: 0.3 },
    { day: 'Tue', value: 0.4 },
    { day: 'Wed', value: 0.35 },
    { day: 'Thu', value: 0.5 },
    { day: 'Fri', value: 0.65 },
    { day: 'Sat', value: 0.8 },
    { day: 'Sun', value: 0.75 },
  ];

  const SVG_WIDTH = 300;
  const SVG_HEIGHT = 200;
  const PADDING = 20;

  const maxValue = 1; // max value for Chlorophyll-a (mg/m³)
  const xScale = (SVG_WIDTH - PADDING * 2) / (data.length - 1);
  const yScale = (value: number) => SVG_HEIGHT - PADDING - (value / maxValue) * (SVG_HEIGHT - PADDING * 2);

  const path = data.map((point, i) => {
      const x = PADDING + i * xScale;
      const y = yScale(point.value);
      return `${i === 0 ? 'M' : 'L'} ${x},${y}`;
    }).join(' ');

  const areaPath = `${path} L ${SVG_WIDTH - PADDING},${SVG_HEIGHT - PADDING} L ${PADDING},${SVG_HEIGHT - PADDING} Z`;

  return (
    <div className="w-full h-full flex flex-col">
      <div className="text-sm text-slate-400 mb-2">Chlorophyll-a (mg/m³) Forecast</div>
      <div className="flex-grow">
        <svg viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`} className="w-full h-full">
          {/* Y-axis labels and grid lines */}
          {[0, 0.5, 1].map(value => (
            <g key={value}>
              <line 
                x1={PADDING} 
                y1={yScale(value)} 
                x2={SVG_WIDTH - PADDING} 
                y2={yScale(value)} 
                stroke="rgba(212, 175, 55, 0.1)"
              />
              <text 
                x={PADDING - 5} 
                y={yScale(value)} 
                dy="0.3em" 
                textAnchor="end" 
                className="text-[8px] fill-slate-500"
              >
                {value.toFixed(1)}
              </text>
            </g>
          ))}
          
          {/* Area under the line */}
          <path d={areaPath} fill="url(#area-gradient)" />
          <defs>
              <linearGradient id="area-gradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="rgba(212, 175, 55, 0.4)" />
                  <stop offset="100%" stopColor="rgba(212, 175, 55, 0.0)" />
              </linearGradient>
          </defs>

          {/* Line path */}
          <path d={path} fill="none" stroke="#D4AF37" strokeWidth="2" />
          
          {/* Data points */}
          {data.map((point, i) => (
             <circle key={i} cx={PADDING + i * xScale} cy={yScale(point.value)} r="3" fill="#D4AF37" />
          ))}

          {/* X-axis labels */}
          {data.map((point, i) => (
            <text 
              key={i} 
              x={PADDING + i * xScale} 
              y={SVG_HEIGHT - PADDING + 10} 
              textAnchor="middle"
              className="text-[9px] fill-slate-400 font-semibold"
            >
              {point.day}
            </text>
          ))}
        </svg>
      </div>
    </div>
  );
};

export default ForecastChart;
