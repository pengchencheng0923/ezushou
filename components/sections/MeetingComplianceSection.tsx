
import React from 'react';
import MeetingComplianceChart from '../charts/MeetingComplianceChart';
import { MEETING_COMPLIANCE_DATA } from '../../constants';
import SectionCard from '../shared/SectionCard';

const contentChecklist = [
  { name: '党员大会', frequency: '每季度', status: 'completed' },
  { name: '支委会', frequency: '每月', status: 'pending' },
  { name: '党课', frequency: '每季度', status: 'completed' },
  { name: '主题党日', frequency: '每月', status: 'completed' },
  { name: '组织生活会', frequency: '每半年', status: 'overdue' },
  { name: '谈心谈话', frequency: '经常性', status: 'ongoing' },
];

const StatusIcon: React.FC<{ status: string }> = ({ status }) => {
  switch (status) {
    case 'completed': return <i className="fa-solid fa-check-circle text-green-500"></i>;
    case 'pending': return <i className="fa-solid fa-clock text-blue-500"></i>;
    case 'overdue': return <i className="fa-solid fa-exclamation-triangle text-red-500 animate-pulse"></i>;
    case 'ongoing': return <i className="fa-solid fa-sync text-slate-500"></i>;
    default: return null;
  }
};

const MeetingComplianceSection: React.FC = () => {
  return (
    <SectionCard title="一、会议召开频次达标率" icon="fas fa-tasks">
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">
        <div className="xl:col-span-3">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">会议类型达标统计</h3>
          <MeetingComplianceChart data={MEETING_COMPLIANCE_DATA} />
        </div>
        <div className="xl:col-span-2">
          <h3 className="text-lg font-semibold text-gray-700 mb-3">组织生活内容清单</h3>
          <div className="space-y-2">
            {contentChecklist.map(item => (
              <div key={item.name} className="flex items-center justify-between bg-slate-50 p-3 rounded-lg border border-slate-200 hover:border-slate-300 transition-colors">
                <div className="flex items-center">
                  <span className="w-8 text-center text-xl mr-2"><StatusIcon status={item.status} /></span>
                  <div>
                    <p className="font-semibold text-slate-800">{item.name}</p>
                    <p className="text-sm text-slate-500">{item.frequency}</p>
                  </div>
                </div>
                <button className="text-sm font-medium text-red-600 hover:underline focus:outline-none">
                  安排会议 &rarr;
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SectionCard>
  );
};

export default MeetingComplianceSection;