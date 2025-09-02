import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from '@google/genai';
import FileRepository from './knowledge_base/FileRepository';
import AIInteraction from './knowledge_base/AIInteraction';
import type { KnowledgeFile, ChatMessage, SourceReference } from '../types';
import { KNOWLEDGE_BASE_FILES } from '../constants';

const AIKnowledgeBasePage: React.FC = () => {
    const [files, setFiles] = useState<KnowledgeFile[]>(KNOWLEDGE_BASE_FILES);
    const [selectedFileIds, setSelectedFileIds] = useState<Set<string>>(new Set());
    const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [hoveredSourceId, setHoveredSourceId] = useState<string | null>(null);

    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

    const handleSendMessage = async (prompt: string) => {
        if (!prompt || isLoading) return;
        
        setIsLoading(true);
        setError('');

        const userMessage: ChatMessage = { id: `user-${Date.now()}`, role: 'user', text: prompt };
        setChatHistory(prev => [...prev, userMessage]);

        const modelMessageId = `model-${Date.now()}`;
        // Add a placeholder for the model's response
        setChatHistory(prev => [...prev, { id: modelMessageId, role: 'model', text: '' }]);

        try {
            const selectedFiles = files.filter(f => selectedFileIds.has(f.id));
            let context = "你是一个严谨的党建工作知识库助手。请根据下面提供的文件内容来回答问题。你的回答必须完全基于提供的资料，不允许编造。在回答中，当你引用某个文件的内容时，必须在句末用 [文件名] 的格式注明来源。\n\n";
            
            const contextFiles = selectedFiles.length > 0 ? selectedFiles : files;

            context += "=== 文件资料开始 ===\n";
            context += contextFiles.map(f => `文件名: ${f.name}\n内容: ${f.content}\n`).join('---\n');
            context += "=== 文件资料结束 ===\n\n";
            
            const fullPrompt = `${context}请根据以上文件资料，回答问题: ${prompt}`;

            const responseStream = await ai.models.generateContentStream({
                model: "gemini-2.5-flash",
                contents: fullPrompt,
            });

            let fullResponseText = '';
            for await (const chunk of responseStream) {
                const chunkText = chunk.text;
                fullResponseText += chunkText;
                setChatHistory(prev => prev.map(msg => 
                    msg.id === modelMessageId ? { ...msg, text: fullResponseText } : msg
                ));
            }
        
            // Post-processing to extract sources
            const sources: SourceReference[] = [];
            const sourceMap = new Map<string, SourceReference>();
            const citationRegex = /\[([^\]]+?\.txt)\]/g;
            let match;
            
            while ((match = citationRegex.exec(fullResponseText)) !== null) {
                const fileName = match[1];
                const file = files.find(f => f.name === fileName);
                if (file && !sourceMap.has(file.id)) {
                    sourceMap.set(file.id, { fileId: file.id, fileName: file.name });
                }
            }
            
            sources.push(...sourceMap.values());
            
            setChatHistory(prev => prev.map(msg => 
                msg.id === modelMessageId ? { ...msg, sources } : msg
            ));

        } catch (err: any) {
            console.error("AI Error:", err);
            const errorMessage = "抱歉，AI服务暂时无法响应，请稍后再试。";
            setError(errorMessage);
            setChatHistory(prev => prev.map(msg => 
                msg.id === modelMessageId ? { ...msg, text: errorMessage } : msg
            ));
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex h-[calc(100vh)] bg-slate-50 overflow-hidden">
            <FileRepository 
                files={files}
                selectedFileIds={selectedFileIds}
                setSelectedFileIds={setSelectedFileIds}
                hoveredSourceId={hoveredSourceId}
            />
            <AIInteraction
                chatHistory={chatHistory}
                isLoading={isLoading}
                error={error}
                onSendMessage={handleSendMessage}
                selectedFileCount={selectedFileIds.size}
                onClearSelection={() => setSelectedFileIds(new Set())}
                onHoverSource={setHoveredSourceId}
            />
        </div>
    );
};

export default AIKnowledgeBasePage;