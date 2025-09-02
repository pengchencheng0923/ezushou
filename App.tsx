import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import MeetingManagement from './components/MeetingManagement';
import SmartMinutesPage from './components/SmartMinutesPage';
import MeetingDetailsPage from './components/MeetingDetailsPage';
import MeetingRemindersPage from './components/MeetingRemindersPage';
import AIKnowledgeBasePage from './components/AIKnowledgeBasePage';
import type { Meeting, Topic } from './types';
import { MEETING_LIST_DATA } from './constants';

const App: React.FC = () => {
  const [activePage, setActivePage] = useState('数据中心');
  const [currentView, setCurrentView] = useState('main'); // 'main', 'smartMinutes', or 'meetingDetails'
  const [selectedMeeting, setSelectedMeeting] = useState<Meeting | null>(null);
  const [meetings, setMeetings] = useState<Meeting[]>(MEETING_LIST_DATA);

  const handleNavigate = (page: string) => {
    setActivePage(page);
    setCurrentView('main');
    setSelectedMeeting(null);
  }

  const handleGoToSmartMinutes = (meeting: Meeting) => {
    setSelectedMeeting(meeting);
    setCurrentView('smartMinutes');
  }
  
  const handleGoToDetails = (meeting: Meeting) => {
    setSelectedMeeting(meeting);
    setCurrentView('meetingDetails');
  }

  const handleBackToMeetings = () => {
    setCurrentView('main');
    setSelectedMeeting(null);
    // Ensure the sidebar reflects that we are back in meeting management
    setActivePage('会议管理');
  }
  
  const handleCreateMeeting = (newMeetingData: Omit<Meeting, 'id' | 'status'>) => {
    const newMeeting: Meeting = {
        id: `M${Date.now()}`,
        ...newMeetingData,
        status: 'PENDING',
        topics: [],
    };
    setMeetings(prevMeetings => [newMeeting, ...prevMeetings]);
  };

  const handleUpdateMeeting = (updatedMeeting: Meeting) => {
    setMeetings(prevMeetings => prevMeetings.map(m => m.id === updatedMeeting.id ? updatedMeeting : m));
    if (selectedMeeting && selectedMeeting.id === updatedMeeting.id) {
        setSelectedMeeting(updatedMeeting);
    }
  };

  const renderContent = () => {
    if (currentView === 'smartMinutes' && selectedMeeting) {
      return <SmartMinutesPage meeting={selectedMeeting} onBack={handleBackToMeetings} />;
    }
    
    if (currentView === 'meetingDetails' && selectedMeeting) {
      return <MeetingDetailsPage meeting={selectedMeeting} onBack={handleBackToMeetings} onNavigateToSmartMinutes={handleGoToSmartMinutes} />;
    }
    
    switch(activePage) {
      case '数据中心':
        return <Dashboard />;
      case '会议管理':
        return <MeetingManagement 
            meetings={meetings} 
            onNavigateToDetails={handleGoToDetails}
            onCreateMeeting={handleCreateMeeting}
            onUpdateMeeting={handleUpdateMeeting}
        />;
      case '会议提醒':
        return <MeetingRemindersPage 
            meetings={meetings}
            onCreateMeeting={handleCreateMeeting}
        />;
      case 'AI知识库':
        return <AIKnowledgeBasePage />;
      default:
        return <Dashboard />;
    }
  }

  return (
    <div className="flex h-screen bg-slate-100">
      <Sidebar activeLink={activePage} onNavigate={handleNavigate} />
      <main className="flex-1 ml-64 overflow-y-auto">
        {renderContent()}
      </main>
    </div>
  );
};

export default App;