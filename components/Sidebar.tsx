
import React from 'react';
import { Home, Inbox, Star, Folder, Users, LayoutDashboard, Settings, ChevronsRight, ChevronsLeft, Calendar } from 'lucide-react';
import type { Page } from '../types';

interface NavItemProps {
  icon: React.ReactNode;
  text: string;
  isCollapsed: boolean;
  active?: boolean;
  onClick?: () => void;
}

const NavItem: React.FC<NavItemProps> = ({ icon, text, isCollapsed, active, onClick }) => (
  <button 
    onClick={onClick}
    className={`flex items-center p-3 rounded-lg transition-colors w-full text-right ${
      active 
        ? 'primary-container text-on-primary-container elevation-1' 
        : 'text-on-surface-variant hover:surface-1'
    }`}
  >
    {icon}
    {!isCollapsed && <span className="ms-3 font-medium whitespace-nowrap">{text}</span>}
  </button>
);

interface SidebarProps {
  isCollapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
  activePage: Page;
  setActivePage: (page: Page) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isCollapsed, setCollapsed, activePage, setActivePage }) => {
  return (
    <aside className={`surface-1 border-s-2 outline-variant flex flex-col transition-all duration-300 ease-in-out ${isCollapsed ? 'w-20' : 'w-72'} elevation-2`}>
      <div className="flex items-center justify-between p-6 border-b outline-variant h-20">
        {!isCollapsed && (
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 primary rounded-full flex items-center justify-center">
              <span className="text-on-primary font-bold text-lg">P</span>
            </div>
            <span className="text-xl font-bold text-on-surface">PTP Holdings</span>
          </div>
        )}
        <button 
          onClick={() => setCollapsed(!isCollapsed)} 
          className="p-2 text-on-surface-variant hover:surface-2 rounded-full transition-colors"
        >
            {isCollapsed ? <ChevronsLeft size={20} /> : <ChevronsRight size={20} />}
        </button>
      </div>
      <nav className="flex-1 p-6 space-y-3">
        <NavItem icon={<Home size={20} />} text="خانه" isCollapsed={isCollapsed} active={activePage === 'home'} onClick={() => setActivePage('home')} />
        <NavItem icon={<Inbox size={20} />} text="اینباکس" isCollapsed={isCollapsed} active={activePage === 'inbox'} onClick={() => setActivePage('inbox')} />
        <NavItem icon={<Star size={20} />} text="موردعلاقه‌ها" isCollapsed={isCollapsed} active={activePage === 'favorites'} onClick={() => setActivePage('favorites')} />
        <NavItem icon={<Calendar size={20} />} text="تقویم" isCollapsed={isCollapsed} active={activePage === 'calendar'} onClick={() => setActivePage('calendar')} />
        <NavItem icon={<Users size={20} />} text="تیم" isCollapsed={isCollapsed} active={activePage === 'team'} onClick={() => setActivePage('team')} />
        
        <div className="pt-6">
          <div className="px-3 mb-3">
            <div className="h-px outline-variant bg-current opacity-20"></div>
          </div>
          <h3 className={`px-3 text-xs font-semibold text-on-surface-variant uppercase tracking-wider mb-3 ${isCollapsed ? 'text-center' : ''}`}>
            {isCollapsed ? 'ف' : 'فضاها'}
          </h3>
          <div className="space-y-2">
            <NavItem icon={<Folder size={20} className="text-blue-500"/>} text="بازاریابی" isCollapsed={isCollapsed} active={activePage === 'project'} onClick={() => setActivePage('project')} />
            <NavItem icon={<Folder size={20} className="text-green-500"/>} text="توسعه محصول" isCollapsed={isCollapsed} />
            <NavItem icon={<Folder size={20} className="text-purple-500"/>} text="منابع انسانی" isCollapsed={isCollapsed} />
          </div>
        </div>
        <div className="pt-6">
          <div className="px-3 mb-3">
            <div className="h-px outline-variant bg-current opacity-20"></div>
          </div>
          <h3 className={`px-3 text-xs font-semibold text-on-surface-variant uppercase tracking-wider mb-3 ${isCollapsed ? 'text-center' : ''}`}>
            {isCollapsed ? 'د' : 'داشبوردها'}
          </h3>
          <div className="space-y-2">
            <NavItem icon={<LayoutDashboard size={20} />} text="داشبورد اصلی" isCollapsed={isCollapsed} active={activePage === 'dashboard'} onClick={() => setActivePage('dashboard')} />
          </div>
        </div>
      </nav>
      <div className="p-6 border-t outline-variant">
        <NavItem icon={<Settings size={20} />} text="تنظیمات" isCollapsed={isCollapsed} active={activePage === 'settings'} onClick={() => setActivePage('settings')} />
      </div>
    </aside>
  );
};