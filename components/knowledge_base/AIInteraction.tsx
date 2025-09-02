import React, { useState, useRef, useEffect } from 'react';
import type { ChatMessage } from '../../types';
import { AI_KNOWLEDGE_BASE_SUGGESTIONS } from '../../constants';

interface AIInteractionProps {
    chatHistory: ChatMessage[];
    isLoading: boolean;
    error: string;
    onSendMessage: (prompt: string) => void;
    selectedFileCount: number;
    onClearSelection: () => void;
    onHoverSource: (fileId: string | null) => void;
}

// Simple component to render text with basic formatting and citations
const SimpleMarkdown: React.FC<{ text: string }> = ({ text }) => {
    // Replace citations like [filename.txt] with a styled span
    const textWithCitations = text.replace(/\[([^\]]+?\.txt)\]/g, 
        '<span class="citation">$1</span>'
    );

    const html = textWithCitations
        .split('\n')
        .map(line => line.trim() === '' ? '<br/>' : `<p>${line.trim()}</p>`)
        .join('');

    return <div dangerouslySetInnerHTML={{ __html: html.replace(/<p><br\/><\/p>/g, '<br/>') }} />;
};

const AIInteraction: React.FC<AIInteractionProps> = ({ chatHistory, isLoading, error, onSendMessage, selectedFileCount, onClearSelection, onHoverSource }) => {
    const [prompt, setPrompt] = useState('');
    const chatContainerRef = useRef<HTMLDivElement>(null);
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    useEffect(() => {
        if (chatContainerRef.current) {
            chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
        }
    }, [chatHistory]);
    
    useEffect(() => {
        const textarea = textareaRef.current;
        if (textarea) {
            textarea.style.height = 'auto'; // Reset height
            const scrollHeight = textarea.scrollHeight;
            textarea.style.height = `${scrollHeight}px`;
        }
    }, [prompt]);

    const handleSend = () => {
        if (prompt.trim()) {
            onSendMessage(prompt.trim());
            setPrompt('');
        }
    };
    
    const handleSuggestionClick = (suggestion: string) => {
        onSendMessage(suggestion);
    };

    return (
        <main className="flex-1 h-full flex flex-col bg-slate-100">
            <style>{`
                .citation {
                    display: inline-block;
                    background-color: #fef2f2; /* red-50 */
                    color: #991b1b; /* red-800 */
                    padding: 0.1em 0.4em;
                    border-radius: 0.25rem;
                    font-size: 0.8em;
                    font-weight: 600;
                    margin: 0 0.1em;
                }
                .prose p { margin-bottom: 0.5em; }
                .prose p:last-child { margin-bottom: 0; }
            `}</style>
            <div ref={chatContainerRef} className="flex-grow p-6 overflow-y-auto">
                <div className="max-w-4xl mx-auto space-y-8">
                    {chatHistory.length === 0 ? (
                        <div className="text-center pt-16">
                            <div className="inline-block p-4 bg-white rounded-full shadow-md">
                                <i className="fas fa-brain text-5xl text-red-500"></i>
                            </div>
                            <h2 className="text-3xl font-bold text-slate-800 mt-6">智能知识问答</h2>
                            <p className="text-slate-500 mt-2 max-w-lg mx-auto">选择左侧文件作为上下文，或直接向整个知识库提问，AI将为您分析解答。</p>
                            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto">
                                {AI_KNOWLEDGE_BASE_SUGGESTIONS.map((s, i) => (
                                    <button key={i} onClick={() => handleSuggestionClick(s)} className="p-4 bg-white border border-slate-200 rounded-lg text-left text-base text-slate-700 hover:bg-slate-50 hover:border-red-300 transition-all shadow-sm hover:shadow-md flex items-center">
                                        <i className="fa-solid fa-wand-magic-sparkles text-red-400 mr-3"></i>
                                        <span>{s}</span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    ) : (
                        chatHistory.map(msg => (
                            <div key={msg.id} className={`flex items-start gap-4 ${msg.role === 'user' ? 'justify-end' : ''}`}>
                                {msg.role === 'model' && (
                                    <div className="w-10 h-10 rounded-full bg-red-800 text-white flex items-center justify-center flex-shrink-0 shadow-md">
                                        <i className="fas fa-robot"></i>
                                    </div>
                                )}
                                <div className={`flex flex-col max-w-2xl w-full ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                                    <div className={`inline-block p-4 rounded-lg shadow-md ${msg.role === 'user' ? 'bg-red-700 text-white' : 'bg-white text-slate-800'}`}>
                                        <div className="prose prose-sm max-w-none">
                                           {msg.text ? <SimpleMarkdown text={msg.text} /> : <span className="inline-flex items-center"><span className="animate-pulse w-2 h-2 bg-slate-400 rounded-full mr-1.5"></span><span className="animate-pulse w-2 h-2 bg-slate-400 rounded-full mr-1.5" style={{animationDelay: '0.2s'}}></span><span className="animate-pulse w-2 h-2 bg-slate-400 rounded-full" style={{animationDelay: '0.4s'}}></span></span>}
                                        </div>
                                    </div>
                                    {msg.role === 'model' && msg.sources && msg.sources.length > 0 && (
                                        <div className="mt-3 p-3 bg-slate-50 rounded-lg border border-slate-200 w-full">
                                            <h4 className="text-sm font-semibold text-slate-600 mb-2 flex items-center"><i className="fa-solid fa-book-bookmark mr-2 text-slate-400"></i>引用来源</h4>
                                            <ul className="space-y-1.5">
                                                {msg.sources.map((source, index) => (
                                                    <li 
                                                        key={source.fileId} 
                                                        onMouseEnter={() => onHoverSource(source.fileId)}
                                                        onMouseLeave={() => onHoverSource(null)}
                                                        className="text-xs text-sky-700 font-medium cursor-pointer p-1 rounded-md hover:bg-sky-100 flex items-center"
                                                    >
                                                        <span className="bg-slate-200 text-slate-600 font-bold w-5 h-5 flex items-center justify-center rounded-sm mr-2">{index + 1}</span>
                                                        {source.fileName}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}
                                </div>
                                {msg.role === 'user' && (
                                     <div className="w-10 h-10 rounded-full bg-slate-200 text-slate-600 flex items-center justify-center flex-shrink-0 shadow-md font-bold">
                                        张
                                    </div>
                                )}
                            </div>
                        ))
                    )}
                </div>
            </div>
            <div className="p-4 bg-white/80 backdrop-blur-sm border-t border-slate-200 flex-shrink-0">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-2 h-7">
                        {selectedFileCount > 0 ? (
                            <div className="inline-flex items-center text-sm text-slate-600 bg-slate-200 rounded-full px-3 py-1">
                                <i className="fa-solid fa-paperclip mr-2"></i>
                                AI 将基于 <strong className="mx-1">{selectedFileCount}</strong> 个选定文件进行回答。
                                <button onClick={onClearSelection} className="ml-2 text-red-600 hover:text-red-800 font-bold text-lg leading-none">&times;</button>
                            </div>
                        ) : (
                            <p className="text-sm text-slate-500">
                                <i className="fa-solid fa-globe mr-2"></i>
                                AI 将基于整个知识库进行回答。
                            </p>
                        )}
                    </div>
                    {error && <p className="text-red-600 text-sm mb-2 text-center">{error}</p>}
                    <div className="relative">
                        <textarea
                            ref={textareaRef}
                            value={prompt}
                            onChange={e => setPrompt(e.target.value)}
                            onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
                            placeholder="在此输入您的问题，Shift+Enter 换行"
                            rows={1}
                            className="w-full p-4 pr-16 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 resize-none text-base"
                            disabled={isLoading}
                            style={{ maxHeight: '150px', scrollbarWidth: 'thin' }}
                        />
                        <button 
                            onClick={handleSend} 
                            disabled={isLoading || !prompt.trim()} 
                            className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 text-xl text-white bg-red-600 rounded-lg shadow-sm hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 disabled:bg-slate-400 disabled:cursor-not-allowed transition-all"
                            aria-label="Send message"
                        >
                            {isLoading ? <i className="fas fa-spinner fa-spin"></i> : <i className="fas fa-arrow-up"></i>}
                        </button>
                    </div>
                </div>
            </div>
        </main>
    );
};

export default AIInteraction;