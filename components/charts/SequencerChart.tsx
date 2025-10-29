import React from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const data = [
  { time: '00:00', SeqA: 25, SeqB: 30 },
  { time: '04:00', SeqA: 28, SeqB: 35 },
  { time: '08:00', SeqA: 35, SeqB: 40 },
  { time: '12:00', SeqA: 32, SeqB: 38 },
  { time: '16:00', SeqA: 40, SeqB: 45 },
  { time: '20:00', SeqA: 38, SeqB: 42 },
];

const SequencerChart: React.FC = () => {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data} margin={{ top: 10, right: 15, left: -25, bottom: 0 }}>
        <XAxis dataKey="time" stroke="#64748B" fontSize={12} tickLine={false} axisLine={false} />
        <YAxis stroke="#64748B" fontSize={12} tickLine={false} axisLine={false} />
        <Tooltip 
          contentStyle={{ 
            background: 'rgba(26, 26, 26, 0.8)', 
            borderColor: '#D4AF37', 
            borderRadius: '0.5rem',
            backdropFilter: 'blur(4px)'
          }} 
          labelStyle={{ color: '#F7D070' }}
        />
        <Legend wrapperStyle={{fontSize: "12px"}} />
        <Line type="monotone" dataKey="SeqA" name="Sequencer A" stroke="#D4AF37" strokeWidth={2} activeDot={{ r: 6 }} />
        <Line type="monotone" dataKey="SeqB" name="Sequencer B" stroke="#82AFFF" strokeWidth={2} activeDot={{ r: 6 }} />
      </LineChart>
    </ResponsiveContainer>
  );
};

export default SequencerChart;