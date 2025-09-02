import React, { useState } from 'react';
import type { KnowledgeFile } from '../../types';

interface FileRepositoryProps {
    files: KnowledgeFile[];
    selectedFileIds: Set<string>;
    setSelectedFileIds: React.Dispatch<React.SetStateAction<Set<string>>>;
    hoveredSourceId: string | null;
}

const FileRepository: React.FC<FileRepositoryProps> = ({ files, selectedFileIds, setSelectedFileIds, hoveredSourceId }) => {
    const [searchTerm, setSearchTerm] = useState('');

    const handleSelectFile = (fileId: string) => {
        setSelectedFileIds(prev => {
            const newSet = new Set(prev);
            if (newSet.has(fileId)) {
                newSet.delete(fileId);
            } else {
                newSet.add(fileId);
            }
            return newSet;
        });
    };
    
    const categories = [...new Set(files.map(f => f.category))];
    const filteredFiles = files.filter(f => f.name.toLowerCase().includes(searchTerm.toLowerCase()));

    return (
        <aside className="w-[35%] max-w-md h-full border-r border-slate-200 bg-white flex flex-col flex-shrink-0">
            <div className="p-4 border-b border-slate-200 flex-shrink-0">
                <h2 className="text-xl font-bold text-slate-800">AI 知识库</h2>
                <p className="text-sm text-slate-500 mt-1">搜索、查阅、分析所有文件</p>
                <div className="relative mt-4">
                    <i className="fas fa-search absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"></i>
                    <input
                        type="text"
                        placeholder="搜索文件名..."
                        value={searchTerm}
                        onChange={e => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 text-base"
                    />
                </div>
            </div>
            <div className="flex-grow overflow-y-auto p-4 space-y-6">
                {categories.map(category => {
                    const categoryFiles = filteredFiles.filter(f => f.category === category);
                    if (categoryFiles.length === 0) return null;
                    return (
                        <div key={category} className="mb-2">
                            <h3 className="text-base font-semibold text-slate-500 uppercase tracking-wider mb-3 px-1">{category} ({categoryFiles.length})</h3>
                            <ul className="space-y-2">
                                {categoryFiles.map(file => {
                                    const isSelected = selectedFileIds.has(file.id);
                                    const isHovered = hoveredSourceId === file.id;
                                    return (
                                        <li key={file.id}>
                                            <label 
                                                htmlFor={`file-${file.id}`} 
                                                className={`flex items-start p-3 rounded-lg border-2 transition-all duration-200 cursor-pointer 
                                                    ${isSelected ? 'border-red-500 bg-red-50' : 'border-slate-200 hover:border-red-300 hover:bg-red-50/50'} 
                                                    ${isHovered ? 'ring-2 ring-offset-2 ring-sky-500' : ''}`}
                                            >
                                                <input
                                                    type="checkbox"
                                                    id={`file-${file.id}`}
                                                    checked={isSelected}
                                                    onChange={() => handleSelectFile(file.id)}
                                                    className="mt-1 h-5 w-5 rounded border-gray-300 text-red-600 focus:ring-red-500 flex-shrink-0"
                                                />
                                                <div className="ml-4 flex-grow">
                                                    <div className="flex items-center">
                                                        <i className="fa-regular fa-file-lines text-slate-500 mr-2"></i>
                                                        <p className="font-semibold text-slate-800 leading-tight">{file.name}</p>
                                                    </div>
                                                    <div className="text-xs text-slate-500 mt-1.5 flex items-center space-x-4">
                                                        <span><i className="fa-regular fa-calendar-alt mr-1.5"></i>{file.uploadDate}</span>
                                                        <span><i className="fa-solid fa-database mr-1.5"></i>{file.size}</span>
                                                    </div>
                                                </div>
                                            </label>
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>
                    );
                })}
            </div>
            <div className="p-4 border-t border-slate-200 flex-shrink-0">
                 <button className="w-full px-4 py-2.5 text-base font-medium text-white bg-red-600 rounded-lg shadow-sm hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500">
                    <i className="fas fa-upload mr-2"></i> 上传新文件
                 </button>
            </div>
        </aside>
    );
};

export default FileRepository;