import React, { useState, useEffect } from 'react';
import type { ReminderRule, ReminderRuleConfig } from '../../types';
import { REMINDER_TARGET_ROLES } from '../../constants';
import MultiSelectDropdown from '../shared/MultiSelectDropdown';

interface ConfigureRulesModalProps {
  isOpen: boolean;
  onClose: () => void;
  rule: ReminderRule | null;
  onSave: (updatedRule: ReminderRule) => void;
}

const ConfigureRulesModal: React.FC<ConfigureRulesModalProps> = ({ isOpen, onClose, rule, onSave }) => {
  const [config, setConfig] = useState<ReminderRuleConfig>({ enabled: false, daysBefore: 7, recipients: [] });

  useEffect(() => {
    if (isOpen && rule && rule.config) {
      setConfig(rule.config);
    }
  }, [isOpen, rule]);

  const handleSave = () => {
    if (rule) {
      onSave({ ...rule, config });
    }
  };

  const handleConfigChange = (field: keyof ReminderRuleConfig, value: any) => {
    setConfig(prev => ({ ...prev, [field]: value }));
  };

  if (!isOpen || !rule) return null;
  
  const isOndemand = rule.frequency === 'on-demand';

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-40 flex justify-center items-center" aria-modal="true" role="dialog">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl p-6 m-4" role="document">
        <div className="flex justify-between items-center border-b pb-3 mb-4">
          <h2 className="text-xl font-semibold text-slate-800">配置规则: {rule.name}</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600" aria-label="关闭">
            <i className="fas fa-times fa-lg"></i>
          </button>
        </div>
        
        {isOndemand ? (
             <div className="text-center p-8 bg-slate-50 rounded-lg">
                <i className="fas fa-info-circle fa-2x text-slate-400 mb-2"></i>
                <p className="text-slate-600">“{rule.name}”为按需召开会议，无需配置自动提醒规则。</p>
            </div>
        ) : (
            <div className="space-y-6">
              <div className="flex items-center justify-between bg-slate-50 p-3 rounded-lg">
                <label htmlFor="enable-reminder" className="text-base font-medium text-slate-700">启用自动提醒</label>
                <div className="relative inline-block w-12 mr-2 align-middle select-none transition duration-200 ease-in">
                    <input 
                        type="checkbox" 
                        name="toggle" 
                        id="enable-reminder" 
                        checked={config.enabled}
                        onChange={(e) => handleConfigChange('enabled', e.target.checked)}
                        className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 appearance-none cursor-pointer"
                    />
                    <label htmlFor="enable-reminder" className="toggle-label block overflow-hidden h-6 rounded-full bg-slate-300 cursor-pointer"></label>
                </div>
                <style>{`.toggle-checkbox:checked { right: 0; border-color: #ef4444; } .toggle-checkbox:checked + .toggle-label { background-color: #ef4444; }`}</style>
              </div>

              <div className={`space-y-4 transition-opacity duration-300 ${config.enabled ? 'opacity-100' : 'opacity-50 pointer-events-none'}`}>
                <div>
                  <label htmlFor="days-before" className="block text-base font-medium text-slate-700 mb-1">提醒时机</label>
                  <div className="flex items-center space-x-2">
                    <span>在</span>
                    <input
                      type="number"
                      id="days-before"
                      value={config.daysBefore}
                      onChange={(e) => handleConfigChange('daysBefore', parseInt(e.target.value, 10))}
                      min="1"
                      className="w-20 px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500"
                      disabled={!config.enabled}
                    />
                    <span>天前发送提醒</span>
                  </div>
                   <p className="text-sm text-slate-500 mt-1">（基于频次要求，如每月/每季度截止日期计算）</p>
                </div>
                <div>
                  <label className="block text-base font-medium text-slate-700 mb-1">默认提醒对象</label>
                  <MultiSelectDropdown 
                      options={REMINDER_TARGET_ROLES}
                      selectedOptions={config.recipients}
                      setSelectedOptions={(newRecipients) => handleConfigChange('recipients', newRecipients)}
                      placeholder="选择默认提醒对象..."
                      disabled={!config.enabled}
                  />
                </div>
              </div>
            </div>
        )}
        
        <div className="flex justify-end items-center border-t pt-4 mt-6 space-x-3">
          <button type="button" onClick={onClose} className="px-4 py-2 text-base font-medium text-slate-700 bg-white border border-slate-300 rounded-md shadow-sm hover:bg-slate-50">
            取消
          </button>
          <button type="button" onClick={handleSave} disabled={isOndemand} className="px-4 py-2 text-base font-medium text-white bg-red-600 border border-transparent rounded-md shadow-sm hover:bg-red-700 disabled:bg-slate-400 disabled:cursor-not-allowed">
            <i className="fas fa-save mr-2"></i>
            保存配置
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfigureRulesModal;
