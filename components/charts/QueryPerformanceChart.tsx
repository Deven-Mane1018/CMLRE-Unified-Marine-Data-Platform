import React from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

// Generate realistic-looking mock data for the last hour
const generateData = () => {
  const data = [];
  const now = new Date();
  for (let i = 12; i >= 0; i--) {
    const time = new Date(now.getTime() - i * 5 * 60 * 1000);
    data.push({
      time: time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      ms: Math.floor(Math.random() * 80) + 100, // Random value between 100 and 180
    });
  }
  return data;
};

const data = generateData();

const QueryPerformanceChart: React.FC = () => {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data} margin={{ top: 10, right: 15, left: -25, bottom: 0 }}>
        <defs>
          <linearGradient id="colorPerf" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#82AFFF" stopOpacity={0.7}/>
            <stop offset="95%" stopColor="#82AFFF" stopOpacity={0}/>
          </linearGradient>
        </defs>
        <XAxis dataKey="time" stroke="#64748B" fontSize={12} tickLine={false} axisLine={false} />
        <YAxis stroke="#64748B" fontSize={12} tickLine={false} axisLine={false} domain={['dataMin - 20', 'dataMax + 20']} />
        <Tooltip 
          contentStyle={{ 
            background: 'rgba(26, 26, 26, 0.8)', 
            borderColor: '#82AFFF', 
            borderRadius: '0.5rem',
            backdropFilter: 'blur(4px)'
          }} 
          labelStyle={{ color: '#F7D070' }}
          itemStyle={{ color: '#E2E8F0', fontWeight: 'bold' }}
          formatter={(value) => `${value} ms`}
        />
        <Area type="monotone" dataKey="ms" stroke="#82AFFF" strokeWidth={2} fillOpacity={1} fill="url(#colorPerf)" />
      </AreaChart>
    </ResponsiveContainer>
  );
};

export default QueryPerformanceChart;
