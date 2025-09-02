import React, { useState, FormEvent, useEffect } from 'react';
import type { Meeting } from '../../types';
import { ATTENDEE_GROUPS } from '../../constants';

interface CreateMeetingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (meeting: Omit<Meeting, 'id' | 'status'>) => void;
  initialData?: Partial<Pick<Meeting, 'name' | 'type' | 'date'>>;
}

const meetingTypes: Meeting['type'][] = ['党员大会', '支委会', '党课', '主题党日', '组织生活会'];

const CreateMeetingModal: React.FC<CreateMeetingModalProps> = ({ isOpen, onClose, onCreate, initialData }) => {
  const [name, setName] = useState('');
  const [type, setType] = useState<Meeting['type']>('党员大会');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [attendees, setAttendees] = useState(ATTENDEE_GROUPS[0]);
  const [error, setError] = useState('');
  
  const resetForm = () => {
    setName('');
    setType('党员大会');
    setDate('');
    setTime('');
    setAttendees(ATTENDEE_GROUPS[0]);
    setError('');
  };

  useEffect(() => {
    if (isOpen) {
        if (initialData) {
            setName(initialData.name || '');
            setType(initialData.type || '党员大会');
            if (initialData.date) {
                const [isoDate, isoTime] = initialData.date.split(' ');
                setDate(isoDate || '');
                setTime(isoTime || '');
            }
        } else {
            resetForm();
        }
    }
  }, [isOpen, initialData]);


  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name || !type || !date || !time || !attendees) {
      setError('所有字段均为必填项。');
      return;
    }
    setError('');
    onCreate({
      name,
      type,
      date: `${date} ${time}`,
      attendees,
      createdBy: '张三', // Placeholder for current user
    });
    resetForm();
    onClose(); // Close modal on successful creation
  };

  const handleClose = () => {
    resetForm();
    onClose();
  }

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-40 flex justify-center items-center" aria-modal="true" role="dialog">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl p-6 m-4" role="document">
        <div className="flex justify-between items-center border-b pb-3 mb-4">
          <h2 className="text-xl font-semibold text-slate-800">{initialData ? '创建计划会议' : '创建新会议'}</h2>
          <button onClick={handleClose} className="text-slate-400 hover:text-slate-600" aria-label="关闭">
            <i className="fas fa-times fa-lg"></i>
          </button>
        </div>
        <form onSubmit={handleSubmit} noValidate>
          <div className="space-y-4">
            <div>
              <label htmlFor="meeting-name" className="block text-base font-medium text-slate-700 mb-1">会议名称</label>
              <input
                type="text"
                id="meeting-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500"
                required
              />
            </div>
            <div>
              <label htmlFor="meeting-type" className="block text-base font-medium text-slate-700 mb-1">会议类型</label>
              <select
                id="meeting-type"
                value={type}
                onChange={(e) => setType(e.target.value as Meeting['type'])}
                className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500 bg-white"
                required
              >
                {meetingTypes.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="meeting-date" className="block text-base font-medium text-slate-700 mb-1">会议日期</label>
                <input
                  type="date"
                  id="meeting-date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500"
                  required
                />
              </div>
              <div>
                <label htmlFor="meeting-time" className="block text-base font-medium text-slate-700 mb-1">会议时间</label>
                <input
                  type="time"
                  id="meeting-time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500"
                  required
                />
              </div>
            </div>
            <div>
              <label htmlFor="meeting-attendees" className="block text-base font-medium text-slate-700 mb-1">参会范围</label>
              <select
                id="meeting-attendees"
                value={attendees}
                onChange={(e) => setAttendees(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500 bg-white"
                required
              >
                {ATTENDEE_GROUPS.map(group => (
                  <option key={group} value={group}>{group}</option>
                ))}
              </select>
            </div>
          </div>
          {error && <p className="text-red-600 text-sm mt-4">{error}</p>}
          <div className="flex justify-end items-center border-t pt-4 mt-6 space-x-3">
            <button
              type="button"
              onClick={handleClose}
              className="px-4 py-2 text-base font-medium text-slate-700 bg-white border border-slate-300 rounded-md shadow-sm hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-400"
            >
              取消
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-base font-medium text-white bg-red-600 border border-transparent rounded-md shadow-sm hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
            >
              <i className="fas fa-save mr-2"></i>
              保存会议
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateMeetingModal;