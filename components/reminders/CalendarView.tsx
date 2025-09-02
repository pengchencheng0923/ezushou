import React from 'react';
import { REMINDER_RULES } from '../../constants';
import type { Meeting, ReminderRule } from '../../types';

interface CalendarViewProps {
    currentDate: Date;
    setCurrentDate: React.Dispatch<React.SetStateAction<Date>>;
    meetings: Meeting[];
    onEventClick: (rule: ReminderRule, date: Date) => void;
}

interface CalendarEvent {
    name: string;
    type: 'required' | 'completed';
    rule?: ReminderRule;
    date?: Date;
}

const getEventsForDay = (day: number, month: number, year: number, meetings: Meeting[]): CalendarEvent[] => {
    const events: CalendarEvent[] = [];
    const currentDate = new Date(year, month, day);
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    
    // Find completed meetings from data
    const completedMeetingsOnDay = meetings.filter(m => m.date.startsWith(dateStr) && m.status === 'COMPLETED');
    completedMeetingsOnDay.forEach(m => events.push({ name: m.name, type: 'completed' }));
    
    // Check which rules apply to this month
    const completedThisMonth = (ruleName: string) => meetings.some(m => 
        new Date(m.date).getFullYear() === year &&
        new Date(m.date).getMonth() === month &&
        m.type === ruleName &&
        m.status === 'COMPLETED'
    );

    REMINDER_RULES.forEach(rule => {
        let isDue = false;
        switch(rule.frequency) {
            case 'monthly':
                isDue = day === 10 && !completedThisMonth(rule.name);
                break;
            case 'quarterly':
                isDue = day === 15 && (month + 1) % 3 === 0 && !completedThisMonth(rule.name);
                break;
            case 'semi-annually':
                isDue = day === 25 && (month === 5 || month === 11) && !completedThisMonth(rule.name);
                break;
            case 'annually':
                isDue = day === 1 && month === 11 && !completedThisMonth(rule.name);
                break;
        }

        if (isDue) {
             events.push({ name: rule.name, type: 'required', rule: rule, date: currentDate });
        }
    });

    // Handle fixed day events like "主题党日"
    const themeDayRule = REMINDER_RULES.find(r => r.id === 'R05');
    if (themeDayRule && day === 20 && !completedThisMonth(themeDayRule.name)) {
        events.push({ name: themeDayRule.name, type: 'required', rule: themeDayRule, date: currentDate });
    }

    return events;
}

const CalendarView: React.FC<CalendarViewProps> = ({ currentDate, setCurrentDate, meetings, onEventClick }) => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    const firstDayOfMonth = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const changeMonth = (delta: number) => {
        setCurrentDate(prev => new Date(prev.getFullYear(), prev.getMonth() + delta, 1));
    };

    const calendarDays = [];
    for (let i = 0; i < firstDayOfMonth; i++) {
        calendarDays.push(<div key={`empty-start-${i}`} className="border border-slate-200 bg-slate-50"></div>);
    }
    
    for (let day = 1; day <= daysInMonth; day++) {
        const events = getEventsForDay(day, month, year, meetings);
        const isToday = new Date().toDateString() === new Date(year, month, day).toDateString();
        calendarDays.push(
            <div key={day} className={`border border-slate-200 p-2 flex flex-col ${isToday ? 'bg-red-50' : 'bg-white'}`}>
                <div className={`font-semibold text-right ${isToday ? 'text-red-600' : 'text-slate-700'}`}>{day}</div>
                <div className="flex-grow space-y-1 mt-1 overflow-y-auto" style={{maxHeight: '5rem'}}>
                    {events.map((event, i) => {
                        const isRequired = event.type === 'required' && event.rule && event.date;
                        const EventTag = isRequired ? 'button' : 'div';
                        return (
                            <EventTag 
                                key={i} 
                                onClick={isRequired ? () => onEventClick(event.rule!, event.date!) : undefined}
                                className={`w-full text-left text-xs p-1 rounded-md truncate ${isRequired ? 'cursor-pointer hover:ring-2 hover:ring-red-400' : ''} ${event.type === 'completed' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}
                            >
                               {event.type === 'completed' ? <i className="fas fa-check-circle mr-1"></i> : <i className="fas fa-exclamation-triangle mr-1"></i>}
                               {event.name}
                               {event.type === 'required' && <span className="ml-1 font-bold">(待办)</span>}
                            </EventTag>
                        );
                    })}
                </div>
            </div>
        );
    }

    const totalCells = calendarDays.length;
    const remainingCells = (7 - (totalCells % 7)) % 7;
    for (let i = 0; i < remainingCells; i++) {
        calendarDays.push(<div key={`empty-end-${i}`} className="border border-slate-200 bg-slate-50"></div>);
    }
    
    return (
        <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200/80">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold text-slate-800">
                    {`${year}年 ${month + 1}月`}
                </h2>
                <div className="flex items-center space-x-2">
                    <button onClick={() => changeMonth(-1)} className="px-3 py-1.5 border border-slate-300 rounded-md hover:bg-slate-100"><i className="fas fa-chevron-left"></i></button>
                    <button onClick={() => setCurrentDate(new Date())} className="px-4 py-1.5 border border-slate-300 rounded-md hover:bg-slate-100 text-base">今天</button>
                    <button onClick={() => changeMonth(1)} className="px-3 py-1.5 border border-slate-300 rounded-md hover:bg-slate-100"><i className="fas fa-chevron-right"></i></button>
                </div>
            </div>
            <div className="grid grid-cols-7 text-center font-semibold text-slate-500 text-sm mb-2">
                <div>日</div><div>一</div><div>二</div><div>三</div><div>四</div><div>五</div><div>六</div>
            </div>
            <div className="grid grid-cols-7 grid-rows-5 gap-0" style={{minHeight: '450px'}}>
                {calendarDays}
            </div>
        </div>
    );
};

export default CalendarView;