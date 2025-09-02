import React, { useState } from 'react';
import CalendarView from './reminders/CalendarView';
import ReminderRules from './reminders/ReminderRules';
import OrgTreeFilter from './OrgTreeFilter';
import CreateMeetingModal from './modals/CreateMeetingModal';
import ManualReminderModal from './modals/ManualReminderModal';
import ConfigureRulesModal from './modals/ConfigureRulesModal';
import type { Meeting, ReminderRule } from '../types';

interface MeetingRemindersPageProps {
    meetings: Meeting[];
    onCreateMeeting: (meetingData: Omit<Meeting, 'id' | 'status'>) => void;
}

const MeetingRemindersPage: React.FC<MeetingRemindersPageProps> = ({ meetings, onCreateMeeting }) => {
    const [currentDate, setCurrentDate] = useState(new Date());
    const [selectedOrg, setSelectedOrg] = useState('全部组织');
    
    // State for modals
    const [isCreateModalOpen, setCreateModalOpen] = useState(false);
    const [createModalInitialData, setCreateModalInitialData] = useState<Partial<Pick<Meeting, 'name' | 'type' | 'date'>> | undefined>(undefined);
    const [isManualReminderModalOpen, setManualReminderModalOpen] = useState(false);
    const [isConfigureRuleModalOpen, setConfigureRuleModalOpen] = useState(false);
    const [selectedRule, setSelectedRule] = useState<ReminderRule | null>(null);
    const [rules, setRules] = useState<ReminderRule[]>([]); // To hold dynamic rule data
    
    // Toast notification state
    const [toastMessage, setToastMessage] = useState('');

    const showToast = (message: string) => {
        setToastMessage(message);
        setTimeout(() => setToastMessage(''), 3000);
    };

    const handleCalendarEventClick = (rule: ReminderRule, date: Date) => {
        const year = date.getFullYear();
        const month = date.getMonth() + 1;
        setCreateModalInitialData({
            name: `${year}年 ${month}月 ${rule.name}`,
            type: rule.name as Meeting['type'], // This assumes rule name matches meeting type
            date: `${year}-${String(month).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`,
        });
        setCreateModalOpen(true);
    };

    const handleOpenManualReminder = (rule: ReminderRule) => {
        setSelectedRule(rule);
        setManualReminderModalOpen(true);
    };

    const handleOpenConfigureRule = (rule: ReminderRule) => {
        setSelectedRule(rule);
        setConfigureRuleModalOpen(true);
    };
    
    const handleSendReminder = (message: string) => {
        console.log("Sending reminder:", message);
        setManualReminderModalOpen(false);
        showToast('提醒已发送！');
    };
    
    const handleSaveRuleConfig = (updatedRule: ReminderRule) => {
        console.log("Saving config:", updatedRule);
        // Here you would update the state or call an API
        setConfigureRuleModalOpen(false);
        showToast('规则配置已保存！');
    };

    return (
        <>
            <CreateMeetingModal 
                isOpen={isCreateModalOpen}
                onClose={() => {
                    setCreateModalOpen(false);
                    setCreateModalInitialData(undefined);
                }}
                onCreate={onCreateMeeting}
                initialData={createModalInitialData}
            />
             <ManualReminderModal
                isOpen={isManualReminderModalOpen}
                onClose={() => setManualReminderModalOpen(false)}
                rule={selectedRule}
                onSend={handleSendReminder}
            />
            <ConfigureRulesModal
                isOpen={isConfigureRuleModalOpen}
                onClose={() => setConfigureRuleModalOpen(false)}
                rule={selectedRule}
                onSave={handleSaveRuleConfig}
            />

            {toastMessage && (
                <div className="fixed top-5 right-5 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-bounce">
                    <i className="fa-solid fa-check-circle mr-2"></i>{toastMessage}
                </div>
            )}
            
            <div className="p-6 md:p-8">
                <div className="flex flex-wrap justify-between items-center mb-6 gap-4">
                    <h1 className="text-3xl font-bold text-slate-800 flex items-center">
                       <i className="fa-solid fa-bell mr-3 text-yellow-500"></i> 会议提醒
                    </h1>
                     <div className="flex items-center space-x-2 flex-wrap gap-y-2">
                        <label htmlFor="org-filter" className="text-base font-medium text-slate-700">组织:</label>
                        <OrgTreeFilter selectedOrg={selectedOrg} setSelectedOrg={setSelectedOrg} />
                     </div>
                </div>
                <div className="space-y-6">
                    <CalendarView 
                        currentDate={currentDate} 
                        setCurrentDate={setCurrentDate} 
                        meetings={meetings}
                        onEventClick={handleCalendarEventClick}
                    />
                    <ReminderRules 
                        currentMonth={currentDate} 
                        onManualReminder={handleOpenManualReminder}
                        onConfigureRule={handleOpenConfigureRule}
                    />
                </div>
            </div>
        </>
    );
};

export default MeetingRemindersPage;