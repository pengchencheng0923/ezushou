import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';
import type { MeetingData } from '../../types';

interface ChartProps {
  data: MeetingData[];
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="bg-white p-3 rounded-lg shadow-lg border border-slate-200">
        <p className="font-bold text-slate-800">{label}</p>
        <p className="text-sm text-slate-600">达标率: <span className="font-semibold">{`${data.rate}%`}</span></p>
        <p className="text-sm text-slate-600">应开/实开: <span className="font-semibold">{`${data.required} / ${data.actual}`}</span></p>
      </div>
    );
  }
  return null;
};

const MeetingComplianceChart: React.FC<ChartProps> = ({ data }) => {
  return (
    <div style={{ width: '100%', height: 300 }}>
      <ResponsiveContainer>
        <BarChart
          data={data}
          margin={{
            top: 5,
            right: 20,
            left: -10,
            bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
          <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#475569' }} />
          <YAxis unit="%" tick={{ fontSize: 12, fill: '#475569' }} domain={[0, 110]}/>
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(239, 68, 68, 0.1)' }} />
          <Legend wrapperStyle={{fontSize: "14px", paddingTop: "10px"}}/>
          <Bar dataKey="rate" name="达标率" fill="#ef4444" barSize={30}>
             {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.rate < 50 ? '#ef4444' : (entry.rate < 85 ? '#f59e0b' : '#22c55e')} />
             ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default MeetingComplianceChart;