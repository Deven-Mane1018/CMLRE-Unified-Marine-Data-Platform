import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const data = [
  { name: 'Tuna', mt: 400 },
  { name: 'Sardine', mt: 300 },
  { name: 'Mackerel', mt: 500 },
  { name: 'Shrimp', mt: 280 },
  { name: 'Other', mt: 189 },
];
const colors = ['#B89B3E', '#D4AF37', '#F7D070', '#B89B3E', '#D4AF37'];

const CatchChart: React.FC = () => {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} margin={{ top: 10, right: 15, left: -25, bottom: 0 }}>
        <XAxis dataKey="name" stroke="#64748B" fontSize={12} tickLine={false} axisLine={false} />
        <YAxis stroke="#64748B" fontSize={12} tickLine={false} axisLine={false} />
        <Tooltip 
          cursor={{fill: 'rgba(212, 175, 55, 0.1)'}}
          contentStyle={{ 
            background: 'rgba(26, 26, 26, 0.8)', 
            borderColor: '#D4AF37', 
            borderRadius: '0.5rem',
            backdropFilter: 'blur(4px)'
          }} 
          labelStyle={{ color: '#F7D070' }}
          itemStyle={{ color: '#E2E8F0' }}
        />
        <Bar dataKey="mt" fill="#D4AF37" radius={[4, 4, 0, 0]}>
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
};

export default CatchChart;