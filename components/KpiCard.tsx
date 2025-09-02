import React from 'react';
import type { KpiCardData } from '../types';

interface KpiCardProps {
  data: KpiCardData;
}

const colorClasses: { [key: string]: { bg: string; text: string } } = {
  green: { bg: 'bg-green-100', text: 'text-green-600' },
  blue: { bg: 'bg-blue-100', text: 'text-blue-600' },
  yellow: { bg: 'bg-yellow-100', text: 'text-yellow-600' },
  purple: { bg: 'bg-purple-100', text: 'text-purple-600' },
};

const KpiCard: React.FC<KpiCardProps> = ({ data }) => {
  const { value, unit, title, description, icon, color } = data;
  const colors = colorClasses[color] || { bg: 'bg-gray-100', text: 'text-gray-600' };

  return (
    <div className="bg-white p-5 rounded-lg shadow-sm border border-slate-200/80 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
      <div className="flex items-center mb-3">
        <div className={`w-12 h-12 rounded-full flex items-center justify-center mr-4 ${colors.bg} ${colors.text}`}>
          {icon}
        </div>
        <div className="flex-grow">
          <div>
            <span className="text-3xl font-bold text-slate-800">{value}</span>
            <span className="text-base text-slate-500 ml-1">{unit}</span>
          </div>
          <p className="text-base font-medium text-slate-700 mt-0.5">{title}</p>
        </div>
      </div>
      <p className="text-sm text-slate-400 mt-1">{description}</p>
    </div>
  );
};

export default KpiCard;