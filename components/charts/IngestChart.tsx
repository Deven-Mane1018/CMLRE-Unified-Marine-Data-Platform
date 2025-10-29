import React from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Mon', GB: 40 },
  { name: 'Tue', GB: 30 },
  { name: 'Wed', GB: 50 },
  { name: 'Thu', GB: 45 },
  { name: 'Fri', GB: 60 },
  { name: 'Sat', GB: 55 },
  { name: 'Sun', GB: 70 },
];

const IngestChart: React.FC = () => {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data} margin={{ top: 10, right: 15, left: -25, bottom: 0 }}>
        <defs>
          <linearGradient id="colorIngest" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.8}/>
            <stop offset="95%" stopColor="#D4AF37" stopOpacity={0}/>
          </linearGradient>
        </defs>
        <XAxis dataKey="name" stroke="#64748B" fontSize={12} tickLine={false} axisLine={false} />
        <YAxis stroke="#64748B" fontSize={12} tickLine={false} axisLine={false} />
        <Tooltip 
          contentStyle={{ 
            background: 'rgba(26, 26, 26, 0.8)', 
            borderColor: '#D4AF37', 
            borderRadius: '0.5rem',
            backdropFilter: 'blur(4px)'
          }} 
          labelStyle={{ color: '#F7D070' }}
          itemStyle={{ color: '#E2E8F0' }}
        />
        <Area type="monotone" dataKey="GB" stroke="#D4AF37" fillOpacity={1} fill="url(#colorIngest)" />
      </AreaChart>
    </ResponsiveContainer>
  );
};

export default IngestChart;