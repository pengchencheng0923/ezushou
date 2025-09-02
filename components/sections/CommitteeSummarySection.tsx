
import React from 'react';
import SectionCard from '../shared/SectionCard';

const keySecretaries = [
  { id: 1, name: '董事会事务部/行政事务部党支部', secretary: '韩冰' },
  { id: 2, name: '好望角型船事业部党总支', secretary: '王世伟' },
  { id: 3, name: '巴拿马型船事业部党总支', secretary: '李震' },
  { id: 4, name: '灵便型船事业部党总支', secretary: '崔东星' },
  { id: 15, name: '党委工作部党支部', secretary: '杨静' },
];

const CommitteeSummarySection: React.FC = () => {
  return (
    <SectionCard title="四、各支部支委情况" icon="fas fa-users-cog">
       <div className="space-y-3">
         {keySecretaries.map(s => (
            <div key={s.id} className="flex items-center justify-between p-3 bg-white border border-slate-200 rounded-md hover:bg-slate-50 transition-colors">
                <p className="flex-1 text-base text-slate-700 truncate pr-2" title={s.name}>{s.name}</p>
                <div className="flex-shrink-0">
                    <span className="text-sm font-medium text-slate-500 mr-1">书记:</span>
                    <span className="font-semibold text-slate-800">{s.secretary}</span>
                </div>
            </div>
         ))}
       </div>
       <div className="mt-4 text-center">
        <button className="w-full px-4 py-2 text-base font-medium text-slate-700 bg-slate-100 border border-slate-200 rounded-md shadow-sm hover:bg-slate-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors">
            查看完整名册
        </button>
       </div>
    </SectionCard>
  );
};

export default CommitteeSummarySection;