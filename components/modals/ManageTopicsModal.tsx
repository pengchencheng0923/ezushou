import React, { useState, useEffect, FormEvent } from 'react';
import type { Meeting, Topic } from '../../types';

interface ManageTopicsModalProps {
  isOpen: boolean;
  onClose: () => void;
  meeting: Meeting;
  onAddTopic: (meetingId: string, topic: Omit<Topic, 'id'>) => void;
  onUpdateTopic: (meetingId: string, topic: Topic) => void;
  onDeleteTopic: (meetingId: string, topicId: string) => void;
  onReorderTopics: (meetingId: string, reorderedTopics: Topic[]) => void;
}

const initialFormState = {
  title: '',
  description: '',
  assignedPerson: '',
  attachmentName: undefined as string | undefined,
};

type FormState = typeof initialFormState & { attachmentFile: File | null };

const ManageTopicsModal: React.FC<ManageTopicsModalProps> = ({ isOpen, onClose, meeting, onAddTopic, onUpdateTopic, onDeleteTopic, onReorderTopics }) => {
  const [formData, setFormData] = useState<FormState>({ ...initialFormState, attachmentFile: null });
  const [editingTopic, setEditingTopic] = useState<Topic | null>(null);
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [error, setError] = useState('');
  
  useEffect(() => {
    if (!isFormVisible) {
        setEditingTopic(null);
    }
    if (!editingTopic) {
        setFormData({ ...initialFormState, attachmentFile: null });
    }
  }, [isFormVisible, editingTopic]);


  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setFormData(prev => ({ ...prev, attachmentFile: file, attachmentName: file.name }));
    }
  };

  const removeAttachment = () => {
    setFormData(prev => ({ ...prev, attachmentFile: null, attachmentName: undefined }));
    // Reset file input value
    const fileInput = document.getElementById('topic-attachment') as HTMLInputElement;
    if (fileInput) fileInput.value = '';
  };

  const resetForm = () => {
    setFormData({ ...initialFormState, attachmentFile: null });
    setEditingTopic(null);
    setIsFormVisible(false);
    setError('');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.description || !formData.assignedPerson) {
      setError('所有字段均为必填项。');
      return;
    }
    
    const topicData = {
        title: formData.title,
        description: formData.description,
        assignedPerson: formData.assignedPerson,
        attachmentName: formData.attachmentName,
    };

    if (editingTopic) {
      onUpdateTopic(meeting.id, { ...editingTopic, ...topicData });
    } else {
      onAddTopic(meeting.id, topicData);
    }
    resetForm();
  };

  const handleEdit = (topic: Topic) => {
    setEditingTopic(topic);
    setFormData({
        title: topic.title,
        description: topic.description,
        assignedPerson: topic.assignedPerson,
        attachmentName: topic.attachmentName,
        attachmentFile: null,
    });
    setIsFormVisible(true);
  };
  
  const handleDelete = (topicId: string) => {
    if (window.confirm('您确定要删除此议题吗？')) {
      onDeleteTopic(meeting.id, topicId);
    }
  };
  
  const handleReorder = (index: number, direction: 'up' | 'down') => {
    if (!meeting.topics) return;
    const newTopics = [...meeting.topics];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    
    if (targetIndex < 0 || targetIndex >= newTopics.length) return;

    [newTopics[index], newTopics[targetIndex]] = [newTopics[targetIndex], newTopics[index]];
    onReorderTopics(meeting.id, newTopics);
  };

  const numberToChineseOrdinal = (num: number): string => {
    const ordinals = ['一', '二', '三', '四', '五', '六', '七', '八', '九', '十'];
    const numStr = String(num);
    if (num > 0 && num <= 10) return `第${ordinals[num - 1]}`;
    if (num > 10 && num < 20) return `第十${ordinals[num - 11]}`;
    // Basic support for others, can be expanded
    return `第${num}`;
  };

  const handleCancelEdit = () => {
    resetForm();
  }
  
  const toggleFormVisibility = () => {
    if (isFormVisible && !editingTopic) {
        setIsFormVisible(false);
    } else {
        setEditingTopic(null);
        setIsFormVisible(true);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-40 flex justify-center items-start pt-10" aria-modal="true" role="dialog">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl p-6 m-4" role="document">
        <div className="flex justify-between items-center border-b pb-3 mb-4">
          <h2 className="text-xl font-semibold text-slate-800">管理会议议题</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600" aria-label="关闭">
            <i className="fas fa-times fa-lg"></i>
          </button>
        </div>
        
        <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 mb-5">
            <h3 className="text-lg font-bold text-slate-900">{meeting.name}</h3>
            <div className="grid grid-cols-2 gap-x-4 gap-y-1 mt-2 text-base text-slate-600">
                <p><strong>类型:</strong> {meeting.type}</p>
                <p><strong>状态:</strong> {meeting.status}</p>
                <p><strong>时间:</strong> {meeting.date}</p>
                <p><strong>参会范围:</strong> {meeting.attendees}</p>
            </div>
        </div>

        <div className="mb-4">
            <button onClick={toggleFormVisibility} className="px-4 py-2 text-base font-medium text-white bg-red-600 rounded-md shadow-sm hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500">
                <i className={`fas ${isFormVisible && !editingTopic ? 'fa-minus' : 'fa-plus'} mr-2`}></i> 
                {isFormVisible && !editingTopic ? '收起表单' : '添加新议题'}
            </button>
        </div>
        
        {isFormVisible && (
            <form onSubmit={handleSubmit} noValidate className="bg-slate-50 border border-slate-200 p-4 rounded-lg mb-6 space-y-4">
                <h3 className="font-semibold text-lg text-slate-800">{editingTopic ? '编辑议题' : '添加新议题'}</h3>
                 <div>
                    <label htmlFor="topic-title" className="block text-base font-medium text-slate-700 mb-1">议题标题</label>
                    <input type="text" id="topic-title" name="title" value={formData.title} onChange={handleInputChange} className="w-full px-3 py-2 border border-slate-300 rounded-md" required />
                </div>
                 <div>
                    <label htmlFor="topic-desc" className="block text-base font-medium text-slate-700 mb-1">议题描述</label>
                    <textarea id="topic-desc" name="description" value={formData.description} onChange={handleInputChange} rows={3} className="w-full px-3 py-2 border border-slate-300 rounded-md" required></textarea>
                </div>
                 <div>
                    <label htmlFor="topic-person" className="block text-base font-medium text-slate-700 mb-1">负责人</label>
                    <input type="text" id="topic-person" name="assignedPerson" value={formData.assignedPerson} onChange={handleInputChange} className="w-full px-3 py-2 border border-slate-300 rounded-md" required />
                </div>
                 <div>
                    <label htmlFor="topic-attachment" className="block text-base font-medium text-slate-700 mb-1">附件 (可选)</label>
                    {formData.attachmentName ? (
                        <div className="flex items-center justify-between p-2 bg-slate-200 rounded-md text-sm">
                            <span className="text-slate-700 truncate">
                                <i className="fas fa-paperclip mr-2 text-slate-500"></i>{formData.attachmentName}
                            </span>
                            <button type="button" onClick={removeAttachment} className="text-red-500 hover:text-red-700 font-semibold ml-2">移除</button>
                        </div>
                    ) : (
                        <input type="file" id="topic-attachment" onChange={handleFileChange} className="w-full text-sm text-slate-500 file:mr-4 file:py-1.5 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-red-50 file:text-red-700 hover:file:bg-red-100 cursor-pointer"/>
                    )}
                </div>
                {error && <p className="text-red-600 text-sm">{error}</p>}
                <div className="flex justify-end space-x-3">
                    <button type="button" onClick={handleCancelEdit} className="px-4 py-2 bg-white border border-slate-300 rounded-md">取消</button>
                    <button type="submit" className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700">{editingTopic ? '保存更改' : '添加议题'}</button>
                </div>
            </form>
        )}

        <div>
            <h3 className="text-lg font-semibold text-slate-800 mb-2">议题列表 ({meeting.topics?.length || 0})</h3>
            <div className="space-y-3 max-h-[22rem] overflow-y-auto pr-2">
                {meeting.topics && meeting.topics.length > 0 ? (
                    meeting.topics.map((topic, index) => (
                        <div key={topic.id} className="bg-white p-3 border border-slate-200 rounded-md shadow-sm">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h4 className="font-bold text-slate-900"><span className="text-red-600">{numberToChineseOrdinal(index + 1)}议题:</span> {topic.title}</h4>
                                    <p className="text-slate-600 mt-1">{topic.description}</p>
                                </div>
                                <div className="flex-shrink-0 ml-4 flex items-center space-x-2">
                                    <div className="flex flex-col">
                                        <button onClick={() => handleReorder(index, 'up')} disabled={index === 0} className="text-slate-400 hover:text-slate-700 disabled:opacity-30 disabled:cursor-not-allowed text-xs px-1" aria-label="Move topic up"><i className="fas fa-chevron-up"></i></button>
                                        <button onClick={() => handleReorder(index, 'down')} disabled={index === meeting.topics!.length - 1} className="text-slate-400 hover:text-slate-700 disabled:opacity-30 disabled:cursor-not-allowed text-xs px-1" aria-label="Move topic down"><i className="fas fa-chevron-down"></i></button>
                                    </div>
                                    <button onClick={() => handleEdit(topic)} className="text-blue-600 hover:text-blue-800" aria-label={`编辑议题 ${topic.title}`}><i className="fas fa-edit"></i> 编辑</button>
                                    <button onClick={() => handleDelete(topic.id)} className="text-red-600 hover:text-red-800" aria-label={`删除议题 ${topic.title}`}><i className="fas fa-trash"></i> 删除</button>
                                </div>
                            </div>
                            <div className="text-sm text-slate-500 mt-2 flex items-center justify-between">
                                <span><strong>负责人:</strong> {topic.assignedPerson}</span>
                                {topic.attachmentName && (
                                    <span className="bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full text-xs font-medium">
                                        <i className="fas fa-paperclip mr-1"></i>
                                        <a href="#" onClick={(e) => e.preventDefault()} title={topic.attachmentName} className="hover:underline">{topic.attachmentName}</a>
                                    </span>
                                )}
                            </div>
                        </div>
                    ))
                ) : (
                    <p className="text-slate-500 text-center py-4 bg-slate-50 rounded-md">暂无议题。请点击上方按钮添加。</p>
                )}
            </div>
        </div>
      </div>
    </div>
  );
};

export default ManageTopicsModal;