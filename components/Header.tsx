
import React, { useState } from 'react';
import { Search, Bell, LayoutGrid, List, User, LogOut, Settings } from 'lucide-react';
import type { ViewType, AuthUser } from '../types';

interface HeaderProps {
    activeView: ViewType;
    setActiveView: (view: ViewType) => void;
    showViewSwitcher?: boolean;
    currentUser?: AuthUser;
    onLogout?: () => void;
    onNavigateToProfile?: () => void;
}

const ViewSwitcherButton: React.FC<{ icon: React.ReactNode; isActive: boolean; onClick: () => void; label: string }> = ({ icon, isActive, onClick, label }) => (
    <button 
        onClick={onClick} 
        aria-label={label} 
        className={`p-3 rounded-lg transition-colors ${
            isActive 
                ? 'primary text-on-primary elevation-1' 
                : 'text-on-surface-variant hover:surface-2'
        }`}
    >
        {icon}
    </button>
)

export const Header: React.FC<HeaderProps> = ({ 
  activeView, 
  setActiveView, 
  showViewSwitcher = false,
  currentUser,
  onLogout,
  onNavigateToProfile
}) => {
  const [showUserMenu, setShowUserMenu] = useState(false);

  const getRoleLabel = (role: string) => {
    const roleLabels = {
      admin: 'مدیر سیستم',
      manager: 'سرپرست',
      member: 'عضو',
      viewer: 'مشاهده‌کننده'
    };
    return roleLabels[role as keyof typeof roleLabels] || role;
  };

  const getRoleColor = (role: string) => {
    const roleColors = {
      admin: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
      manager: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
      member: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
      viewer: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
    };
    return roleColors[role as keyof typeof roleColors] || 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200';
  };

  return (
    <header className="flex-shrink-0 h-20 surface-1 border-b outline-variant flex items-center justify-between px-8 elevation-1">
        <div className="flex items-center gap-6">
            <div className="relative">
                <Search size={20} className="absolute start-4 top-1/2 -translate-y-1/2 text-on-surface-variant" />
                <input 
                    type="text" 
                    placeholder="جستجو در پروژه..." 
                    className="surface-2 border outline-variant rounded-xl ps-12 pe-6 py-3 w-80 focus:ring-2 focus:ring-primary focus:outline-none transition-all duration-300 text-on-surface placeholder-on-surface-variant"
                />
            </div>
             {showViewSwitcher && (
                <div className="flex items-center surface-2 p-1 rounded-xl">
                    <ViewSwitcherButton icon={<LayoutGrid size={20} />} isActive={activeView === 'board'} onClick={() => setActiveView('board')} label="نمای بورد" />
                    <ViewSwitcherButton icon={<List size={20} />} isActive={activeView === 'list'} onClick={() => setActiveView('list')} label="نمای لیست" />
                </div>
             )}
        </div>
        <div className="flex items-center gap-4">
            <button className="p-3 text-on-surface-variant hover:surface-2 rounded-full relative transition-colors">
                <Bell size={20} />
                <span className="absolute top-2 right-2 w-3 h-3 error rounded-full"></span>
            </button>
            
            {currentUser && (
              <div className="relative">
                <button
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="flex items-center gap-4 p-3 hover:surface-2 rounded-xl transition-colors"
                >
                  <div className="w-10 h-10 relative">
                    <img 
                        src={currentUser.avatarUrl} 
                        alt={currentUser.name}
                        className="rounded-full w-full h-full object-cover ring-2 ring-outline-variant"
                    />
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-surface-1"></div>
                  </div>
                  <div className="text-right hidden md:block">
                    <p className="text-sm font-medium text-on-surface">{currentUser.name}</p>
                    <span className="inline-block px-3 py-1 rounded-full text-xs font-medium secondary-container text-on-secondary-container">
                      {getRoleLabel(currentUser.userRole)}
                    </span>
                  </div>
                </button>

                {showUserMenu && (
                  <div className="absolute top-full left-0 mt-3 w-72 surface-1 rounded-xl elevation-3 border outline-variant py-3 z-50">
                    <div className="px-6 py-4 border-b outline-variant">
                      <div className="flex items-center gap-3">
                        <img 
                          src={currentUser.avatarUrl} 
                          alt={currentUser.name}
                          className="w-12 h-12 rounded-full ring-2 ring-outline-variant"
                        />
                        <div>
                          <p className="text-sm font-medium text-on-surface">{currentUser.name}</p>
                          <p className="text-xs text-on-surface-variant">{currentUser.email}</p>
                          <span className="inline-block px-2 py-1 rounded-full text-xs font-medium secondary-container text-on-secondary-container mt-1">
                            {getRoleLabel(currentUser.userRole)}
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="py-2">
                      <button
                        onClick={() => {
                          onNavigateToProfile?.();
                          setShowUserMenu(false);
                        }}
                        className="w-full flex items-center gap-3 px-6 py-3 text-sm text-on-surface hover:surface-2 transition-colors"
                      >
                        <User size={16} />
                        پروفایل کاربری
                      </button>
                      
                      <button
                        onClick={() => {
                          // Navigate to settings
                          window.location.href = '/settings';
                          setShowUserMenu(false);
                        }}
                        className="w-full flex items-center gap-3 px-6 py-3 text-sm text-on-surface hover:surface-2 transition-colors"
                      >
                        <Settings size={16} />
                        تنظیمات
                      </button>
                    </div>
                    
                    <div className="border-t outline-variant pt-2">
                      <button
                        onClick={() => {
                          onLogout?.();
                          setShowUserMenu(false);
                        }}
                        className="w-full flex items-center gap-3 px-6 py-3 text-sm error hover:error-container transition-colors"
                      >
                        <LogOut size={16} />
                        خروج
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
        </div>
    </header>
  );
};