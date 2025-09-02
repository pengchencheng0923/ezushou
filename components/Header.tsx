import React, { useState } from 'react';
import OrgTreeFilter from './OrgTreeFilter';

const Header: React.FC = () => {
  const [selectedOrg, setSelectedOrg] = useState('全部组织');
  
  return (
    <div className="flex flex-wrap justify-between items-center mb-6 gap-4">
      <h1 className="text-3xl font-bold text-slate-800">党建工作数据看板</h1>
      <div className="flex items-center space-x-2 flex-wrap gap-y-2">
        <label htmlFor="org-filter" className="text-base font-medium text-slate-700">组织:</label>
        <OrgTreeFilter selectedOrg={selectedOrg} setSelectedOrg={setSelectedOrg} />

        <label htmlFor="start-date" className="text-base font-medium text-slate-700 ml-2">时间范围:</label>
        <input type="date" id="start-date" name="start-date" className="px-3 py-1.5 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 text-base" defaultValue="2025-01-01" />
        <span className="text-slate-500">-</span>
        <input type="date" id="end-date" name="end-date" className="px-3 py-1.5 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 text-base" defaultValue="2025-09-01" />
        
        <button className="px-4 py-2 text-base font-medium text-slate-700 bg-white border border-slate-300 rounded-md shadow-sm hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors">
            <i className="fas fa-filter mr-1"></i> 应用
        </button>
        <button className="px-4 py-2 text-base font-medium text-white bg-red-600 border border-transparent rounded-md shadow-sm hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors">
            <i className="fas fa-file-export mr-1"></i> 导出报表
        </button>
      </div>
    </div>
  );
};

export default Header;