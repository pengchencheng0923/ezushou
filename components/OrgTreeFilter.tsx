import React, { useState, useRef, useEffect } from 'react';
import { ORG_TREE_DATA } from '../constants';
import type { OrgNode } from '../types';

interface OrgTreeFilterProps {
  selectedOrg: string;
  setSelectedOrg: (org: string) => void;
}

interface TreeNodeProps {
  node: OrgNode;
  onSelect: (name: string) => void;
}

const TreeNode: React.FC<TreeNodeProps> = ({ node, onSelect }) => {
  const [isOpen, setIsOpen] = useState(false);
  const hasChildren = node.children && node.children.length > 0;

  const handleToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (hasChildren) {
      setIsOpen(!isOpen);
    }
  };

  const handleSelect = (e: React.MouseEvent) => {
      e.stopPropagation();
      onSelect(node.name);
  }

  return (
    <li>
      <div className="flex items-center p-1.5 rounded-md hover:bg-slate-100 cursor-pointer" onClick={handleSelect}>
        <i
          className={`fa-solid ${
            hasChildren ? (isOpen ? 'fa-minus-square' : 'fa-plus-square') : 'fa-square'
          } w-6 text-center text-slate-400 transition-transform duration-200`}
          onClick={handleToggle}
        ></i>
        <span className="flex-grow text-slate-700">{node.name}</span>
      </div>
      {hasChildren && isOpen && (
        <ul className="pl-5 border-l border-slate-200 ml-2.5">
          {node.children?.map((child) => (
            <TreeNode key={child.name} node={child} onSelect={onSelect} />
          ))}
        </ul>
      )}
    </li>
  );
};

const OrgTreeFilter: React.FC<OrgTreeFilterProps> = ({ selectedOrg, setSelectedOrg }) => {
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [wrapperRef]);
  
  const handleSelect = (name: string) => {
      setSelectedOrg(name);
      setIsOpen(false);
  }

  return (
    <div className="relative w-64" ref={wrapperRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        type="button"
        className="w-full bg-white border border-slate-300 rounded-md shadow-sm pl-3 pr-10 py-1.5 text-left cursor-default focus:outline-none focus:ring-2 focus:ring-red-500 sm:text-base"
      >
        <span className="block truncate">{selectedOrg}</span>
        <span className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
          <i className="fas fa-sort text-slate-400"></i>
        </span>
      </button>
      {isOpen && (
        <div className="absolute z-10 mt-1 w-full bg-white shadow-lg max-h-80 rounded-md py-1 text-base ring-1 ring-black ring-opacity-5 overflow-auto focus:outline-none sm:text-base">
          <ul className="text-base p-2 space-y-1">
            <li>
                <div className="flex items-center p-1.5 rounded-md hover:bg-slate-100 cursor-pointer font-semibold" onClick={() => handleSelect('全部组织')}>
                    <i className="fa-solid fa-sitemap w-6 text-center text-slate-400"></i>
                    <span>全部组织</span>
                </div>
            </li>
            {ORG_TREE_DATA.map((node) => (
              <TreeNode key={node.name} node={node} onSelect={handleSelect} />
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default OrgTreeFilter;