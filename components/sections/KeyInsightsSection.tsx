
import React from 'react';

interface InsightCardProps {
    icon: string;
    value: string;
    title: string;
    actionText: string;
    color: 'red' | 'yellow' | 'blue';
}

const InsightCard: React.FC<InsightCardProps> = ({ icon, value, title, actionText, color }) => {
    const colors = {
        red: { bg: 'bg-red-50', border: 'border-red-200', text: 'text-red-700', iconBg: 'bg-red-100', action: 'text-red-600' },
        yellow: { bg: 'bg-yellow-50', border: 'border-yellow-200', text: 'text-yellow-700', iconBg: 'bg-yellow-100', action: 'text-yellow-600' },
        blue: { bg: 'bg-blue-50', border: 'border-blue-200', text: 'text-blue-700', iconBg: 'bg-blue-100', action: 'text-blue-600' },
    };
    const c = colors[color];

    return (
        <div className={`p-4 rounded-lg border flex flex-col justify-between ${c.bg} ${c.border}`}>
            <div className="flex items-start">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center mr-3 ${c.iconBg}`}>
                    <i className={`${icon} ${c.text}`}></i>
                </div>
                <div>
                    <p className={`text-2xl font-bold ${c.text}`}>{value}</p>
                    <p className="text-base font-medium text-slate-800">{title}</p>
                </div>
            </div>
            <button className={`mt-3 text-left text-sm font-semibold hover:underline focus:outline-none ${c.action}`}>
                {actionText} &rarr;
            </button>
        </div>
    );
};


const KeyInsightsSection: React.FC = () => {
    return (
        <div className="mb-8">
            <h2 className="text-xl font-semibold text-slate-800 mb-3">关键洞察与待办</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <InsightCard
                    icon="fas fa-exclamation-triangle"
                    value="1 项"
                    title="会议召开预警"
                    actionText="立即安排组织生活会"
                    color="red"
                />
                <InsightCard
                    icon="fas fa-user-times"
                    value="5 人"
                    title="党费未按时缴纳"
                    actionText="发送补缴提醒"
                    color="yellow"
                />
                <InsightCard
                    icon="fas fa-user-plus"
                    value="2 名"
                    title="发展对象待考察"
                    actionText="查看发展详情"
                    color="blue"
                />
            </div>
        </div>
    );
};

export default KeyInsightsSection;