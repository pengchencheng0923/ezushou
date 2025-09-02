import React, { useState, useEffect } from 'react';
import type { Meeting, MeetingStatus, Topic } from '../types';
import CreateMeetingModal from './modals/CreateMeetingModal';
import ManageTopicsModal from './modals/ManageTopicsModal';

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
    className: 'bg-yellow-100 text-yellow-800 animate-pulse'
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

const statusFilters: { label: string; value: MeetingStatus | 'ALL' }[] = [
    { label: '全部', value: 'ALL' },
    { label: '待召开', value: 'PENDING' },
    { label: '进行中', value: 'IN_PROGRESS' },
    { label: '已结束', value: 'COMPLETED' },
    { label: '已取消', value: 'CANCELLED' },
];

interface MeetingManagementProps {
  meetings: Meeting[];
  onNavigateToDetails: (meeting: Meeting) => void;
  onCreateMeeting: (meetingData: Omit<Meeting, 'id' | 'status'>) => void;
  onUpdateMeeting: (meeting: Meeting) => void;
}


const MeetingManagement: React.FC<MeetingManagementProps> = ({ meetings, onNavigateToDetails, onCreateMeeting, onUpdateMeeting }) => {
  const [activeFilter, setActiveFilter] = useState<MeetingStatus | 'ALL'>('ALL');
  const [filteredMeetings, setFilteredMeetings] = useState<Meeting[]>(meetings);
  
  const [isCreateModalOpen, setCreateModalOpen] = useState(false);
  const [isTopicsModalOpen, setTopicsModalOpen] = useState(false);
  const [selectedMeeting, setSelectedMeeting] = useState<Meeting | null>(null);

  useEffect(() => {
    if (activeFilter === 'ALL') {
      setFilteredMeetings(meetings);
    } else {
      const filtered = meetings.filter(meeting => meeting.status === activeFilter);
      setFilteredMeetings(filtered);
    }
  }, [activeFilter, meetings]);

  const handleCreateMeeting = (newMeetingData: Omit<Meeting, 'id' | 'status'>) => {
    onCreateMeeting(newMeetingData);
    setCreateModalOpen(false);
  };

  const handleOpenTopicsModal = (meeting: Meeting) => {
    setSelectedMeeting(meeting);
    setTopicsModalOpen(true);
  };

  const handleCloseTopicsModal = () => {
    setTopicsModalOpen(false);
    setSelectedMeeting(null);
  };

  const handleAddTopic = (meetingId: string, topicData: Omit<Topic, 'id'>) => {
    const meetingToUpdate = meetings.find(m => m.id === meetingId);
    if (!meetingToUpdate) return;

    const newTopic: Topic = { ...topicData, id: `T${Date.now()}` };
    const updatedMeeting = {
        ...meetingToUpdate,
        topics: [...(meetingToUpdate.topics || []), newTopic]
    };
    onUpdateMeeting(updatedMeeting);
    setSelectedMeeting(updatedMeeting); // Keep modal state in sync
  };

  const handleUpdateTopic = (meetingId: string, updatedTopic: Topic) => {
    const meetingToUpdate = meetings.find(m => m.id === meetingId);
    if (!meetingToUpdate) return;
    
    const updatedTopics = (meetingToUpdate.topics || []).map(t => t.id === updatedTopic.id ? updatedTopic : t);
    const updatedMeeting = { ...meetingToUpdate, topics: updatedTopics };
    onUpdateMeeting(updatedMeeting);
    setSelectedMeeting(updatedMeeting);
  };

  const handleDeleteTopic = (meetingId: string, topicId: string) => {
     const meetingToUpdate = meetings.find(m => m.id === meetingId);
    if (!meetingToUpdate) return;

    const updatedTopics = (meetingToUpdate.topics || []).filter(t => t.id !== topicId);
    const updatedMeeting = { ...meetingToUpdate, topics: updatedTopics };
    onUpdateMeeting(updatedMeeting);
    setSelectedMeeting(updatedMeeting);
  };

  const handleReorderTopics = (meetingId: string, reorderedTopics: Topic[]) => {
    const meetingToUpdate = meetings.find(m => m.id === meetingId);
    if (!meetingToUpdate) return;

    const updatedMeeting = { ...meetingToUpdate, topics: reorderedTopics };
    onUpdateMeeting(updatedMeeting);
    setSelectedMeeting(updatedMeeting);
  };


  return (
    <>
      <CreateMeetingModal 
        isOpen={isCreateModalOpen}
        onClose={() => setCreateModalOpen(false)}
        onCreate={handleCreateMeeting}
      />
      {selectedMeeting && (
          <ManageTopicsModal
            isOpen={isTopicsModalOpen}
            onClose={handleCloseTopicsModal}
            meeting={selectedMeeting}
            onAddTopic={handleAddTopic}
            onUpdateTopic={handleUpdateTopic}
            onDeleteTopic={handleDeleteTopic}
            onReorderTopics={handleReorderTopics}
          />
      )}
      <div className="p-6 md:p-8">
        <div className="flex flex-wrap justify-between items-center mb-6 gap-4">
          <h1 className="text-3xl font-bold text-slate-800">会议管理</h1>
          <div className="flex items-center space-x-2">
            <button 
              onClick={() => setCreateModalOpen(true)}
              className="px-5 py-2.5 text-base font-medium text-white bg-red-600 border border-transparent rounded-md shadow-sm hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors"
            >
              <i className="fas fa-plus mr-2"></i> 创建会议
            </button>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200/80">
          <div className="flex items-center border-b border-slate-200 mb-4">
              {statusFilters.map(filter => (
                  <button
                      key={filter.value}
                      onClick={() => setActiveFilter(filter.value)}
                      className={`px-4 py-2 -mb-px border-b-2 font-medium text-base transition-colors duration-200 ${
                          activeFilter === filter.value
                          ? 'border-red-600 text-red-600'
                          : 'border-transparent text-slate-500 hover:text-red-600 hover:border-red-300'
                      }`}
                      aria-pressed={activeFilter === filter.value}
                  >
                      {filter.label}
                  </button>
              ))}
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-base text-left text-slate-600">
              <thead className="text-sm text-slate-700 uppercase bg-slate-100 border-b-2 border-slate-200">
                <tr>
                  <th scope="col" className="px-6 py-3 font-semibold">会议名称</th>
                  <th scope="col" className="px-6 py-3 font-semibold">会议类型</th>
                  <th scope="col" className="px-6 py-3 font-semibold">会议时间</th>
                  <th scope="col" className="px-6 py-3 font-semibold">创建人</th>
                  <th scope="col" className="px-6 py-3 font-semibold text-center">议题数</th>
                  <th scope="col" className="px-6 py-3 font-semibold text-center">状态</th>
                  <th scope="col" className="px-6 py-3 font-semibold text-center">操作</th>
                </tr>
              </thead>
              <tbody>
                {filteredMeetings.map((meeting) => (
                  <tr key={meeting.id} className="bg-white border-b border-slate-200/80 hover:bg-red-500/5 transition-colors">
                    <td className="px-6 py-4">
                      <button onClick={() => onNavigateToDetails(meeting)} className="text-left">
                        <span className="font-bold text-lg text-slate-900 hover:text-red-700 transition-colors">{meeting.name}</span>
                      </button>
                    </td>
                    <td className="px-6 py-4">{meeting.type}</td>
                    <td className="px-6 py-4">{meeting.date}</td>
                    <td className="px-6 py-4">{meeting.createdBy}</td>
                    <td className="px-6 py-4 text-center">{meeting.topics?.length || 0}</td>
                    <td className="px-6 py-4 text-center">
                      <span className={`px-2.5 py-1 text-sm font-semibold rounded-full ${statusStyles[meeting.status].className}`}>
                        {statusStyles[meeting.status].text}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center space-x-4">
                       <button 
                          onClick={() => handleOpenTopicsModal(meeting)}
                          className="font-medium text-sky-600 hover:text-sky-800 hover:underline focus:outline-none">
                          <i className="fa-solid fa-list-check mr-1"></i> 管理议题
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex justify-between items-center mt-4 text-base text-slate-500">
              <span>共显示 {filteredMeetings.length} 条记录</span>
              <div className="flex items-center space-x-1">
                  <button className="px-2 py-1 border border-slate-300 rounded-md hover:bg-slate-100 disabled:opacity-50" disabled>&laquo; 上一页</button>
                  <span className="px-3 py-1 bg-red-100 text-red-700 rounded-md font-medium">1</span>
                  <button className="px-2 py-1 border border-slate-300 rounded-md hover:bg-slate-100 disabled:opacity-50">下一页 &raquo;</button>
              </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default MeetingManagement;