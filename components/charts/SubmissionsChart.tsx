import React from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Jan', count: 120 },
  { name: 'Feb', count: 150 },
  { name: 'Mar', count: 130 },
  { name: 'Apr', count: 180 },
  { name: 'May', count: 210 },
  { name: 'Jun', count: 250 },
];

const SubmissionsChart: React.FC = () => {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data} margin={{ top: 10, right: 15, left: -25, bottom: 0 }}>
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
        <Line type="monotone" dataKey="count" stroke="#D4AF37" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 6 }} />
      </LineChart>
    </ResponsiveContainer>
  );
};

export default SubmissionsChart;