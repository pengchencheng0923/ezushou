import React, { useState, useEffect } from 'react';
import type { ReminderRule } from '../../types';
import { REMINDER_TARGET_ROLES } from '../../constants';
import MultiSelectDropdown from '../shared/MultiSelectDropdown';

interface ManualReminderModalProps {
  isOpen: boolean;
  onClose: () => void;
  rule: ReminderRule | null;
  onSend: (message: string) => void;
}

const ManualReminderModal: React.FC<ManualReminderModalProps> = ({ isOpen, onClose, rule, onSend }) => {
  const [recipients, setRecipients] = useState<string[]>([]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (isOpen && rule) {
      // Set initial state when modal opens
      setRecipients(rule.config?.recipients || []);
      setMessage(`【会议提醒】\n\n各位好，\n\n根据组织生活制度要求，${rule.description}的“${rule.name}”即将到期，请相关负责人尽快组织安排。\n\n谢谢！`);
    } else {
      // Reset when modal closes
      setRecipients([]);
      setMessage('');
    }
  }, [isOpen, rule]);

  const handleSubmit = () => {
    if (recipients.length === 0 || !message) {
      alert('请选择至少一个提醒对象并填写提醒内容。');
      return;
    }
    onSend(message);
  };

  if (!isOpen || !rule) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-40 flex justify-center items-center" aria-modal="true" role="dialog">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl p-6 m-4" role="document">
        <div className="flex justify-between items-center border-b pb-3 mb-4">
          <h2 className="text-xl font-semibold text-slate-800">手动提醒: {rule.name}</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600" aria-label="关闭">
            <i className="fas fa-times fa-lg"></i>
          </button>
        </div>
        <div className="space-y-4">
          <div>
            <label className="block text-base font-medium text-slate-700 mb-1">提醒对象</label>
            <MultiSelectDropdown 
                options={REMINDER_TARGET_ROLES}
                selectedOptions={recipients}
                setSelectedOptions={setRecipients}
                placeholder="选择提醒对象..."
            />
          </div>
          <div>
            <label htmlFor="reminder-message" className="block text-base font-medium text-slate-700 mb-1">提醒内容</label>
            <textarea
              id="reminder-message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={6}
              className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500"
            />
          </div>
        </div>
        <div className="flex justify-end items-center border-t pt-4 mt-6 space-x-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-base font-medium text-slate-700 bg-white border border-slate-300 rounded-md shadow-sm hover:bg-slate-50"
          >
            取消
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            className="px-4 py-2 text-base font-medium text-white bg-red-600 border border-transparent rounded-md shadow-sm hover:bg-red-700"
          >
            <i className="fas fa-paper-plane mr-2"></i>
            立即发送
          </button>
        </div>
      </div>
    </div>
  );
};

export default ManualReminderModal;
