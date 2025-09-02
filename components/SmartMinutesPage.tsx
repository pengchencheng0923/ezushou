import React, { useState, useEffect } from 'react';
import type { Meeting, Topic } from '../types';

interface SmartMinutesPageProps {
  meeting: Meeting;
  onBack: () => void;
}

type Step = 'configure' | 'generating' | 'review';
type OutputStyle = 'detailed' | 'actions' | 'decisions';
type OutputTone = 'formal' | 'standard' | 'casual';

interface GenerationConfig {
    style: OutputStyle;
    tone: OutputTone;
    focusedTopics: string[];
}

interface ActionItem {
    id: string;
    text: string;
    assignee: string;
    suggestion?: string;
}

interface GeneratedSection {
    id: string;
    title: string;
    content: string;
    actions: ActionItem[];
}

interface GeneratedMinutes {
    title: string;
    metadata: { key: string; value: string }[];
    sections: GeneratedSection[];
}


const loadingMessages = [
    "正在分析会议议题与目标...",
    "识别关键讨论点与决策...",
    "从记录中提取行动项...",
    "根据您选择的风格调整措辞...",
    "构建纪要文档结构...",
    "润色并完成最终草稿...",
];

const SmartMinutesPage: React.FC<SmartMinutesPageProps> = ({ meeting, onBack }) => {
    const [step, setStep] = useState<Step>('configure');
    const [notesFiles, setNotesFiles] = useState<File[]>([]);
    const [isDragging, setIsDragging] = useState(false);
    
    const [config, setConfig] = useState<GenerationConfig>({
        style: 'detailed',
        tone: 'standard',
        focusedTopics: meeting.topics?.map(t => t.id) || [],
    });
    
    const [generatedMinutes, setGeneratedMinutes] = useState<GeneratedMinutes | null>(null);
    const [error, setError] = useState('');
    const [loadingMessage, setLoadingMessage] = useState(loadingMessages[0]);
    
    useEffect(() => {
      if (step === 'generating') {
          let messageIndex = 0;
          const interval = setInterval(() => {
              messageIndex = (messageIndex + 1) % loadingMessages.length;
              setLoadingMessage(loadingMessages[messageIndex]);
          }, 1500);
          return () => clearInterval(interval);
      }
    }, [step]);
    
    const resetState = () => {
        setStep('configure');
        setGeneratedMinutes(null);
    }

    const handleAddNotesFiles = (files: FileList | null) => {
        if (files) {
            setNotesFiles(prev => [...prev, ...Array.from(files)]);
        }
    };

    const handleRemoveNoteFile = (indexToRemove: number) => {
        setNotesFiles(prev => prev.filter((_, index) => index !== indexToRemove));
    };

    const handleToggleFocusTopic = (topicId: string) => {
        setConfig(prev => {
            const newFocusedTopics = prev.focusedTopics.includes(topicId)
                ? prev.focusedTopics.filter(id => id !== topicId)
                : [...prev.focusedTopics, topicId];
            return { ...prev, focusedTopics: newFocusedTopics };
        });
    };
    
    // This is the core simulation function, now much more advanced
    const createFakeMinutes = (cfg: GenerationConfig): GeneratedMinutes => {
        const toneWording = {
            formal: { intro: '本次会议旨在', conclusion: '会议取得了圆满成功，各项议题均达成共识。', verb: '审议并决定' },
            standard: { intro: '我们开会是为了', conclusion: '会议开得很成功，明确了下一步工作。', verb: '讨论并确定' },
            casual: { intro: '今天大家凑一起，主要是聊聊', conclusion: '今天聊得不错，事情都说明白了。', verb: '聊了聊' }
        }[cfg.tone];

        const allTopics = meeting.topics || [];
        
        const createSections = (): GeneratedSection[] => {
            if (cfg.style === 'actions') {
                return [{
                    id: 's1',
                    title: '行动项汇总',
                    content: '根据本次会议讨论，整理出以下需要跟进的行动项：',
                    actions: allTopics.map((t, i) => ({
                        id: `a${i}`,
                        text: `完成 ${t.title} 的后续工作。`,
                        assignee: t.assignedPerson,
                        suggestion: i % 2 === 0 ? `建议设置截止日期为下周五` : undefined,
                    }))
                }];
            }
            if (cfg.style === 'decisions') {
                 return [{
                    id: 's1',
                    title: '核心决议摘要',
                    content: `经讨论，会议就以下事项达成一致意见：\n- ${allTopics.map(t => `原则上通过关于“${t.title}”的方案`).join('\n- ')}`,
                    actions: []
                }];
            }
            // 'detailed' style
            return allTopics.map((topic, index) => ({
                id: `s${index}`,
                title: `${numberToChineseOrdinal(index + 1)}议题: ${topic.title}`,
                content: `${toneWording.intro}“${topic.description}”。${cfg.focusedTopics.includes(topic.id) ? ' (重点讨论) ' : ''}与会人员一致认为... (此处省略详细讨论过程 ${notesFiles.length > 0 ? `，参考文件：${notesFiles.map(f=>f.name).join('、')}` : ''})。`,
                actions: [{
                    id: `a${index}`,
                    text: `跟进“${topic.title}”的决议，并向委员会报告进展。`,
                    assignee: topic.assignedPerson,
                    suggestion: `建议与 ${meeting.attendees.split('、')[0]} 协同完成`,
                }]
            }));
        };

        return {
            title: `${meeting.name} 会议纪要 (${{detailed: '详细版', actions: '行动版', decisions: '决策版'}[cfg.style]})`,
            metadata: [
                { key: '会议时间', value: meeting.date },
                { key: '参会范围', value: meeting.attendees },
                { key: '纪要风格', value: `${{formal:'正式', standard:'标准', casual:'口语化'}[cfg.tone]}`},
            ],
            sections: createSections()
        };
    };

    const handleGenerate = async () => {
        setStep('generating');
        setError('');
        
        setTimeout(() => {
            try {
                const minutes = createFakeMinutes(config);
                setGeneratedMinutes(minutes);
                setStep('review');
            } catch (err) {
                 console.error(err);
                 setError('生成纪要时发生本地错误，请刷新页面重试。');
                 setStep('configure');
            }
        }, 8000); // Simulate a longer, more realistic generation time
    };

    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => { e.preventDefault(); e.stopPropagation(); };
    const handleDragEnter = (e: React.DragEvent<HTMLDivElement>) => { e.preventDefault(); e.stopPropagation(); setIsDragging(true); };
    const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => { e.preventDefault(); e.stopPropagation(); setIsDragging(false); };
    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
            handleAddNotesFiles(e.dataTransfer.files);
            e.dataTransfer.clearData();
        }
    };

    const numberToChineseOrdinal = (num: number): string => {
        const ordinals = ['一', '二', '三', '四', '五', '六', '七', '八', '九', '十'];
        if (num > 0 && num <= 10) return `第${ordinals[num - 1]}`;
        return `第${num}`;
    };

    const renderConfigureScreen = () => (
        <>
             <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 mb-6">
                <h3 className="text-xl font-bold text-slate-900">{meeting.name}</h3>
                <p className="text-base text-slate-600 mt-1">
                   第一步：请提供更多信息并配置AI，以生成更符合您需求的会议纪要。
                </p>
            </div>
            
            {error && <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-4" role="alert"><p>{error}</p></div>}
            
            <div className="space-y-6">
                {/* --- Upload Section --- */}
                <div>
                    <h4 className="text-lg font-semibold text-slate-800 mb-2">提供上下文材料 (可选)</h4>
                     <div 
                        onDragEnter={handleDragEnter} onDragLeave={handleDragLeave} onDragOver={handleDragOver} onDrop={handleDrop}
                        className={`relative border-2 border-dashed rounded-lg p-6 text-center transition-colors duration-200 ${isDragging ? 'border-red-500 bg-red-50' : 'border-slate-300'}`}
                    >
                        <i className="fas fa-cloud-upload-alt fa-2x text-slate-400 mx-auto"></i>
                        <p className="mt-2 text-sm text-slate-600">拖放会议记录、速记稿等文件到此处，或 <span className="font-semibold text-red-600">点击上传</span></p>
                        <p className="text-xs text-slate-400 mt-1">支持多个 .txt, .md 文件，AI将基于此进行分析</p>
                        <input type="file" accept=".txt,.md" multiple onChange={(e) => handleAddNotesFiles(e.target.files)} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                    </div>
                    {notesFiles.length > 0 && (
                        <div className="mt-3 space-y-2 max-h-24 overflow-y-auto pr-2">
                            {notesFiles.map((file, index) => (
                                <div key={index} className="flex items-center justify-between p-2 bg-slate-100 rounded-md text-sm">
                                    <span className="text-slate-700 truncate"><i className="fas fa-file-alt mr-2 text-slate-500"></i>{file.name}</span>
                                    <button onClick={() => handleRemoveNoteFile(index)} className="text-red-500 hover:text-red-700 font-semibold ml-2 text-xs">移除</button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                 {/* --- AI Configuration Section --- */}
                <div>
                    <h4 className="text-lg font-semibold text-slate-800 mb-3">配置AI生成选项</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Style Options */}
                        <div className="space-y-2">
                            <label className="block text-base font-medium text-slate-700">输出样式</label>
                            <div className="flex space-x-2 rounded-lg bg-slate-100 p-1">
                                <button onClick={() => setConfig(c => ({...c, style: 'detailed'}))} className={`w-full py-1.5 text-sm font-semibold rounded-md transition-colors ${config.style === 'detailed' ? 'bg-white text-red-600 shadow' : 'text-slate-600 hover:bg-white/60'}`}>详细纪要</button>
                                <button onClick={() => setConfig(c => ({...c, style: 'actions'}))} className={`w-full py-1.5 text-sm font-semibold rounded-md transition-colors ${config.style === 'actions' ? 'bg-white text-red-600 shadow' : 'text-slate-600 hover:bg-white/60'}`}>行动项清单</button>
                                <button onClick={() => setConfig(c => ({...c, style: 'decisions'}))} className={`w-full py-1.5 text-sm font-semibold rounded-md transition-colors ${config.style === 'decisions' ? 'bg-white text-red-600 shadow' : 'text-slate-600 hover:bg-white/60'}`}>决策摘要</button>
                            </div>
                        </div>
                        {/* Tone Options */}
                        <div className="space-y-2">
                             <label className="block text-base font-medium text-slate-700">纪要口吻</label>
                             <div className="flex space-x-2 rounded-lg bg-slate-100 p-1">
                                <button onClick={() => setConfig(c => ({...c, tone: 'formal'}))} className={`w-full py-1.5 text-sm font-semibold rounded-md transition-colors ${config.tone === 'formal' ? 'bg-white text-red-600 shadow' : 'text-slate-600 hover:bg-white/60'}`}>正式</button>
                                <button onClick={() => setConfig(c => ({...c, tone: 'standard'}))} className={`w-full py-1.5 text-sm font-semibold rounded-md transition-colors ${config.tone === 'standard' ? 'bg-white text-red-600 shadow' : 'text-slate-600 hover:bg-white/60'}`}>标准</button>
                                <button onClick={() => setConfig(c => ({...c, tone: 'casual'}))} className={`w-full py-1.5 text-sm font-semibold rounded-md transition-colors ${config.tone === 'casual' ? 'bg-white text-red-600 shadow' : 'text-slate-600 hover:bg-white/60'}`}>口语化</button>
                            </div>
                        </div>
                    </div>
                     {/* Focus Options */}
                     {(meeting.topics && meeting.topics.length > 0) && (
                        <div className="mt-4">
                            <label className="block text-base font-medium text-slate-700 mb-2">重点议题 (AI将详述这些内容)</label>
                            <div className="space-y-2">
                                {meeting.topics.map(topic => (
                                    <label key={topic.id} htmlFor={`topic-${topic.id}`} className="flex items-center p-3 bg-white border rounded-lg hover:bg-red-50 cursor-pointer transition-colors">
                                        <input
                                            id={`topic-${topic.id}`}
                                            type="checkbox"
                                            checked={config.focusedTopics.includes(topic.id)}
                                            onChange={() => handleToggleFocusTopic(topic.id)}
                                            className="h-4 w-4 rounded border-gray-300 text-red-600 focus:ring-red-500"
                                        />
                                        <span className="ml-3 text-sm font-medium text-slate-800">{topic.title}</span>
                                    </label>
                                ))}
                            </div>
                        </div>
                     )}
                </div>
            </div>

            <div className="flex justify-end items-center border-t pt-4 mt-6 space-x-3">
                <button type="button" onClick={onBack} className="px-4 py-2 text-base font-medium text-slate-700 bg-white border border-slate-300 rounded-md shadow-sm hover:bg-slate-50">取消</button>
                <button type="button" onClick={handleGenerate} className="px-6 py-2.5 text-base font-medium text-white bg-red-600 rounded-md shadow-sm hover:bg-red-700 disabled:bg-red-300">
                    <i className="fas fa-wand-magic-sparkles mr-2"></i>开始生成纪要
                </button>
            </div>
        </>
    );

    const renderGeneratingScreen = () => (
         <div className="text-center py-20 flex flex-col items-center">
            <div className="relative">
                <div className="w-20 h-20 border-4 border-red-100 rounded-full"></div>
                <div className="absolute inset-0 w-20 h-20 border-4 border-red-500 rounded-full border-t-transparent animate-spin"></div>
                <div className="absolute inset-0 flex items-center justify-center text-red-500">
                    <i className="fas fa-brain fa-2x"></i>
                </div>
            </div>
            <p className="text-lg text-slate-700 mt-6 font-semibold transition-opacity duration-500">{loadingMessage}</p>
            <p className="text-base text-slate-500 mt-1">AI 正在深度分析与创作，请稍候...</p>
        </div>
    );
    
    const renderReviewScreen = () => (
        <div>
            <div className="flex justify-between items-start mb-4">
                 <h3 className="text-xl font-semibold text-slate-800">第二步：审阅、编辑并导出纪要</h3>
                 <div className="space-x-2">
                    <button type="button" onClick={resetState} className="px-3 py-1.5 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-md shadow-sm hover:bg-slate-50">
                        <i className="fas fa-arrow-left mr-1"></i>重新配置
                    </button>
                    <button type="button" onClick={onBack} className="px-3 py-1.5 text-sm font-medium text-white bg-red-600 rounded-md shadow-sm hover:bg-red-700">
                        完成并返回
                    </button>
                 </div>
            </div>
            <div className="bg-slate-50/80 p-8 rounded-lg border border-slate-200 shadow-inner" style={{ minHeight: '60vh' }}>
                <div className="max-w-3xl mx-auto bg-white p-10 rounded-lg shadow-lg">
                    {generatedMinutes && (
                        <article className="prose max-w-none">
                            <h1 contentEditable suppressContentEditableWarning className="text-center">{generatedMinutes.title}</h1>
                            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-600 my-4 border-t border-b py-2">
                                {generatedMinutes.metadata.map(meta => (
                                    <div key={meta.key}><strong>{meta.key}:</strong> <span contentEditable suppressContentEditableWarning>{meta.value}</span></div>
                                ))}
                            </div>
                            
                            {generatedMinutes.sections.map(section => (
                                <div key={section.id} className="mt-6">
                                    <h3 contentEditable suppressContentEditableWarning>{section.title}</h3>
                                    <p contentEditable suppressContentEditableWarning>{section.content}</p>
                                    {section.actions.length > 0 && (
                                        <div className="mt-4 space-y-3">
                                            <h4 className="font-semibold text-slate-700">行动项:</h4>
                                            {section.actions.map(action => (
                                                <div key={action.id} className="bg-yellow-50 border-l-4 border-yellow-400 p-3 rounded-r-lg">
                                                    <div className="flex justify-between items-center">
                                                        <p contentEditable suppressContentEditableWarning className="flex-grow">{action.text}</p>
                                                        <span contentEditable suppressContentEditableWarning className="ml-4 text-sm font-semibold bg-yellow-200 text-yellow-800 px-2.5 py-0.5 rounded-full whitespace-nowrap">{action.assignee}</span>
                                                    </div>
                                                    {action.suggestion && (
                                                        <div className="mt-2 text-xs text-yellow-700 flex items-center">
                                                            <i className="fas fa-lightbulb mr-1.5"></i>
                                                            <span className="font-medium">AI 建议:</span>
                                                            <span contentEditable suppressContentEditableWarning className="ml-1">{action.suggestion}</span>
                                                        </div>
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </article>
                    )}
                </div>
            </div>
            <div className="flex justify-end items-center mt-4 space-x-3">
                    <button type="button" className="px-4 py-2 text-base font-medium text-sky-700 bg-sky-100 rounded-md hover:bg-sky-200">
                       <i className="fas fa-copy mr-2"></i> 复制内容
                    </button>
                    <button type="button" className="px-4 py-2 text-base font-medium text-green-700 bg-green-100 rounded-md hover:bg-green-200">
                       <i className="fas fa-download mr-2"></i> 导出为 Word
                    </button>
             </div>
        </div>
    );

    return (
        <div className="p-6 md:p-8">
            <div className="flex flex-wrap justify-between items-center mb-6 gap-4">
                <h1 className="text-3xl font-bold text-slate-800 flex items-center">
                    <i className="fa-solid fa-wand-magic-sparkles mr-3 text-purple-500"></i> 智能会议纪要
                </h1>
                 <div className="flex items-center space-x-2 text-sm font-medium text-slate-500">
                    <span className={`px-3 py-1 rounded-full ${step === 'configure' ? 'bg-red-100 text-red-700' : 'bg-slate-200'}`}>1. 配置</span>
                    <span>&rarr;</span>
                    <span className={`px-3 py-1 rounded-full ${step === 'generating' ? 'bg-red-100 text-red-700' : 'bg-slate-200'}`}>2. 生成</span>
                     <span>&rarr;</span>
                    <span className={`px-3 py-1 rounded-full ${step === 'review' ? 'bg-red-100 text-red-700' : 'bg-slate-200'}`}>3. 审阅</span>
                 </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-slate-200/80 p-6 transition-all duration-300">
                {step === 'configure' && renderConfigureScreen()}
                {step === 'generating' && renderGeneratingScreen()}
                {step === 'review' && renderReviewScreen()}
            </div>
        </div>
    );
};

export default SmartMinutesPage;
