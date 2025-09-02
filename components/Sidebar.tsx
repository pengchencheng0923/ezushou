import React, { useState } from 'react';
import { MAIN_NAV_LINKS, SYSTEM_NAV_LINKS } from '../constants';
import type { NavLink } from '../types';

interface NavItemProps {
    link: Omit<NavLink, 'active'>;
    isActive: boolean;
    onClick: () => void;
}

const NavItem: React.FC<NavItemProps> = ({ link, isActive, onClick }) => (
  <a
    href={link.href}
    onClick={(e) => {
        e.preventDefault();
        onClick();
    }}
    className={`flex items-center px-4 py-2.5 text-base font-medium rounded-lg transition-colors duration-200 ${
      isActive
        ? 'bg-red-900/50 text-white'
        : 'text-red-100 hover:bg-red-700 hover:text-white'
    }`}
  >
    <span className="w-6 text-center mr-3 text-lg">{link.icon}</span>
    <span>{link.label}</span>
  </a>
);

interface SidebarProps {
    activeLink: string;
    onNavigate: (label: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeLink, onNavigate }) => {
  const [isSystemMenuOpen, setSystemMenuOpen] = useState(true);

  return (
    <aside className="w-64 bg-red-800 text-red-100 flex flex-col fixed inset-y-0 left-0 z-30">
      <div className="h-16 flex items-center justify-center text-xl font-bold border-b border-red-900/50">
        <i className="fas fa-shield-heart mr-2 text-red-300"></i>
        <span>党支部工作e助手</span>
      </div>

      <nav className="flex-grow p-4 space-y-2 overflow-y-auto">
        {MAIN_NAV_LINKS.map((link) => (
          <NavItem 
            key={link.label} 
            link={link} 
            isActive={activeLink === link.label}
            onClick={() => onNavigate(link.label)}
          />
        ))}

        <div className="pt-4 mt-4 border-t border-red-900/50">
          <button
            onClick={() => setSystemMenuOpen(!isSystemMenuOpen)}
            className="w-full flex items-center justify-between px-4 py-2.5 text-left text-base font-semibold uppercase text-red-300 hover:bg-red-700 hover:text-white rounded-lg focus:outline-none"
          >
            <span>系统管理</span>
            <i
              className={`fas fa-chevron-down w-4 h-4 transition-transform duration-300 ${
                isSystemMenuOpen ? 'rotate-180' : ''
              }`}
            ></i>
          </button>
          {isSystemMenuOpen && (
            <div className="mt-2 space-y-1 pl-4">
              {SYSTEM_NAV_LINKS.map((link) => (
                 <a
                    key={link.label}
                    href={link.href}
                    className="flex items-center px-4 py-2.5 text-base font-medium rounded-lg transition-colors duration-200 text-red-100 hover:bg-red-700 hover:text-white"
                >
                    <span className="w-6 text-center mr-3 text-lg">{link.icon}</span>
                    <span>{link.label}</span>
                </a>
              ))}
            </div>
          )}
        </div>
      </nav>

      <div className="p-4 border-t border-red-900/50">
        <div className="flex items-center">
          <span className="w-10 h-10 bg-red-200 rounded-full flex items-center justify-center text-red-800 text-lg font-semibold mr-3 ring-2 ring-red-300">
            张
          </span>
          <div>
            <div className="text-base font-medium text-white">张三 (党务管理员)</div>
            <div className="space-x-2">
                <a href="#" className="text-sm text-red-300 hover:text-white hover:underline">
                个人中心
                </a>
                <span className="text-red-500">|</span>
                <a href="#" className="text-sm text-red-300 hover:text-white hover:underline">
                退出登录
                </a>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;