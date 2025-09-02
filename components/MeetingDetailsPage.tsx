import React from 'react';
import type { Meeting, MeetingStatus } from '../types';
import SectionCard from './shared/SectionCard';

interface MeetingDetailsPageProps {
  meeting: Meeting;
  onBack: () => void;
  onNavigateToSmartMinutes: (meeting: Meeting) => void;
}

const statusStyles: Record<MeetingStatus, {
  text: string;
  className: string
}> = {
  PENDING: {
    text: '待召开',
    className: 'bg-blue-100 text-blue-800'
  },
  IN_PROGRESS: {
    text: '进行中',
    className: 'bg-yellow-100 text-yellow-800'
  },
  COMPLETED: {
    text: '已结束',
    className: 'bg-green-100 text-green-800'
  },
  CANCELLED: {
    text: '已取消',
    className: 'bg-slate-100 text-slate-600'
  },
};

const numberToChineseOrdinal = (num: number): string => {
    const ordinals = ['一', '二', '三', '四', '五', '六', '七', '八', '九', '十'];
    if (num > 0 && num <= 10) return `第${ordinals[num - 1]}`;
    return `第${num}`;
};


const MeetingDetailsPage: React.FC<MeetingDetailsPageProps> = ({ meeting, onBack, onNavigateToSmartMinutes }) => {
    
  return (
    <div className="p-6 md:p-8">
      <div className="flex flex-wrap justify-between items-center mb-6 gap-4">
         <div>
            <button onClick={onBack} className="text-base font-medium text-slate-600 hover:text-red-700 transition-colors mb-2">
                <i className="fas fa-arrow-left mr-2"></i>
                返回会议列表
            </button>
            <div className="flex items-center gap-4">
                 <h1 className="text-3xl font-bold text-slate-800">{meeting.name}</h1>
                 <span className={`px-3 py-1 text-base font-semibold rounded-full ${statusStyles[meeting.status].className}`}>
                    {statusStyles[meeting.status].text}
                 </span>
            </div>
         </div>
      </div>
      
      <div className="space-y-6">
        <SectionCard title="会议基本信息" icon="fas fa-info-circle">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 text-base">
                <div className="flex">
                    <span className="w-24 font-semibold text-slate-500">会议类型:</span>
                    <span className="text-slate-800">{meeting.type}</span>
                </div>
                 <div className="flex">
                    <span className="w-24 font-semibold text-slate-500">创建人:</span>
                    <span className="text-slate-800">{meeting.createdBy}</span>
                </div>
                <div className="flex">
                    <span className="w-24 font-semibold text-slate-500">会议时间:</span>
                    <span className="text-slate-800">{meeting.date}</span>
                </div>
                <div className="flex">
                    <span className="w-24 font-semibold text-slate-500">参会范围:</span>
                    <span className="text-slate-800">{meeting.attendees}</span>
                </div>
            </div>
        </SectionCard>

        <SectionCard title="会议议题" icon="fas fa-list-ul">
            <div className="space-y-4">
                {meeting.topics && meeting.topics.length > 0 ? (
                    meeting.topics.map((topic, index) => (
                        <div key={topic.id} className="bg-slate-50/80 p-4 border border-slate-200 rounded-lg">
                           <h4 className="font-bold text-lg text-slate-900"><span className="text-red-600">{numberToChineseOrdinal(index + 1)}议题:</span> {topic.title}</h4>
                           <p className="text-slate-600 mt-1 text-base pl-2">{topic.description}</p>
                            <div className="text-base text-slate-500 mt-3 flex items-center justify-between border-t border-slate-200 pt-3">
                                <span><strong>负责人:</strong> {topic.assignedPerson}</span>
                                {topic.attachmentName && (
                                    <span className="bg-blue-100 text-blue-800 px-2.5 py-1 rounded-full text-sm font-medium">
                                        <i className="fas fa-paperclip mr-1.5"></i>
                                        <a href="#" onClick={(e) => e.preventDefault()} title={topic.attachmentName} className="hover:underline">{topic.attachmentName}</a>
                                    </span>
                                )}
                            </div>
                        </div>
                    ))
                ) : (
                    <p className="text-slate-500 text-center py-6 bg-slate-50 rounded-md text-base">本次会议暂未设置议题。</p>
                )}
            </div>
        </SectionCard>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200/80 mt-6 flex justify-end items-center">
            <button 
                className="px-6 py-3 text-lg font-medium text-white bg-purple-600 border border-transparent rounded-md shadow-sm hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 transition-colors disabled:bg-slate-400 disabled:cursor-not-allowed"
                disabled={meeting.status !== 'COMPLETED'}
                onClick={() => onNavigateToSmartMinutes(meeting)}
                title={meeting.status !== 'COMPLETED' ? '仅已结束的会议可生成纪要' : '生成智能会议纪要'}
            >
                <i className="fa-solid fa-wand-magic-sparkles mr-2"></i> 生成智能会议纪要
            </button>
        </div>

      </div>

    </div>
  );
};

export default MeetingDetailsPage;