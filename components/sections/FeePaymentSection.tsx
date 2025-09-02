import React from 'react';
import SectionCard from '../shared/SectionCard';

const MiniKpi: React.FC<{ value: string; unit: string; title: string; icon: string; color: string }> = ({ value, unit, title, icon, color }) => (
  <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 flex items-center transition-all hover:shadow-md hover:border-slate-300">
    <div className={`w-10 h-10 rounded-full flex items-center justify-center mr-4 ${color}`}>
      <i className={icon}></i>
    </div>
    <div>
      <div>
        <span className="text-2xl font-bold text-slate-800">{value}</span>
        <span className="text-base text-slate-500 ml-1">{unit}</span>
      </div>
      <p className="text-base font-medium text-slate-600">{title}</p>
    </div>
  </div>
);

const FeePaymentSection: React.FC = () => {
  return (
    <SectionCard title="二、党费缴纳情况" icon="fas fa-donate">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-4">
        <MiniKpi value="250" unit="人" title="应缴党费人数" icon="fas fa-user-check" color="bg-blue-100 text-blue-500" />
        <MiniKpi value="5" unit="人" title="未按时缴纳人数" icon="fas fa-user-times" color="bg-red-100 text-red-500" />
        <MiniKpi value="98" unit="%" title="按时缴纳率" icon="fas fa-percentage" color="bg-green-100 text-green-500" />
      </div>
      <div>
        <h3 className="text-lg font-semibold text-gray-700 mb-2">提醒与通知</h3>
        <ul className="list-disc list-inside text-base text-gray-600 space-y-1 pl-2">
          <li>每月月底将通过系统消息提醒各支部联络人及时上划党费。</li>
          <li>
            对于未按时缴纳党费的党员，系统将生成通知，由党务联络人负责传达并督促补缴。
            <button className="ml-2 px-3 py-1 text-sm font-medium text-white bg-sky-500 rounded-md shadow-sm hover:bg-sky-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 transition-colors">
              <i className="fa-solid fa-paper-plane mr-1"></i>
              查看/发送补缴通知
            </button>
          </li>
        </ul>
      </div>
    </SectionCard>
  );
};

export default FeePaymentSection;