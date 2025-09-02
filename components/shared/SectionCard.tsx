import React from 'react';

interface SectionCardProps {
  title: string;
  icon: string;
  children: React.ReactNode;
  className?: string;
}

const SectionCard: React.FC<SectionCardProps> = ({ title, icon, children, className = '' }) => (
    <div className={`bg-white p-6 rounded-lg shadow-sm border border-slate-200/80 ${className}`}>
        <h2 className="text-xl font-semibold text-slate-800 mb-4 pb-2 border-b-2 border-red-500 flex items-center">
            <i className={`${icon} mr-3 text-red-500`}></i>{title}
        </h2>
        {children}
    </div>
);

export default SectionCard;