import React from 'react';
import { REMINDER_RULES } from '../../constants';
import type { ReminderRule } from '../../types';

interface ReminderRulesProps {
    currentMonth: Date;
    onManualReminder: (rule: ReminderRule) => void;
    onConfigureRule: (rule: ReminderRule) => void;
}

const getRuleStatus = (rule: ReminderRule, month: number): { text: string; color: string } => {
    if (rule.frequency === 'on-demand') {
        return { text: '按需', color: 'bg-slate-200 text-slate-700' };
    }
    // Simulate some statuses for demo purposes
    if ((rule.id === 'R02' && month % 2 !== 0) || (rule.id === 'R05' && month % 2 !== 0)) {
         return { text: '已完成', color: 'bg-green-100 text-green-700' };
    }
    if ((rule.id === 'R06' && month < 6) || (rule.id === 'R01' && month % 3 === 0)) {
         return { text: '已完成', color: 'bg-green-100 text-green-700' };
    }
    return { text: '待完成', color: 'bg-yellow-100 text-yellow-700' };
};


const ReminderRules: React.FC<ReminderRulesProps> = ({ currentMonth, onManualReminder, onConfigureRule }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200/80">
      <h2 className="text-xl font-semibold text-slate-800 mb-4 pb-2 border-b-2 border-red-500 flex items-center">
        <i className="fas fa-list-check mr-3 text-red-500"></i>提醒规则管理
      </h2>
      <div className="overflow-x-auto">
        <table className="w-full text-base text-left text-slate-600">
          <thead className="text-sm text-slate-700 uppercase bg-slate-100 border-b-2 border-slate-200">
            <tr>
              <th scope="col" className="px-6 py-3 font-semibold">会议名称</th>
              <th scope="col" className="px-6 py-3 font-semibold">所属分类</th>
              <th scope="col" className="px-6 py-3 font-semibold">召开频次</th>
              <th scope="col" className="px-6 py-3 font-semibold text-center">本月状态</th>
              <th scope="col" className="px-6 py-3 font-semibold text-center">操作</th>
            </tr>
          </thead>
          <tbody>
            {REMINDER_RULES.map((rule) => {
              const status = getRuleStatus(rule, currentMonth.getMonth());
              return (
                <tr key={rule.id} className="bg-white border-b border-slate-200/80 hover:bg-red-500/5 transition-colors">
                  <td className="px-6 py-4 font-medium text-slate-900">{rule.name}</td>
                  <td className="px-6 py-4">{rule.category}</td>
                  <td className="px-6 py-4">{rule.description}</td>
                  <td className="px-6 py-4 text-center">
                     <span className={`px-2.5 py-1 text-sm font-semibold rounded-full ${status.color}`}>
                        {status.text}
                      </span>
                  </td>
                  <td className="px-6 py-4 text-center space-x-2">
                    <button 
                        onClick={() => onManualReminder(rule)}
                        className="font-medium text-red-600 hover:text-red-800 hover:underline focus:outline-none text-sm"
                        aria-label={`发送 ${rule.name} 的手动提醒`}
                    >
                        <i className="fa-solid fa-paper-plane mr-1"></i>手动提醒
                    </button>
                    <button 
                        onClick={() => onConfigureRule(rule)}
                        className="font-medium text-slate-600 hover:text-slate-800 hover:underline focus:outline-none text-sm"
                        aria-label={`配置 ${rule.name} 的提醒规则`}
                    >
                        <i className="fa-solid fa-gear mr-1"></i>配置规则
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ReminderRules;