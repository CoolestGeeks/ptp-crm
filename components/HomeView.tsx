import React, { useState, useEffect, useCallback, useRef } from 'react';
import { 
    Clock, Zap, Activity, CheckCircle, MessageSquare, Target, AlertTriangle, 
    Calendar, Plus, Users, TrendingUp, FileText, Star, Bell, Search, Settings,
    GripVertical, X, RotateCcw, Eye, EyeOff, Grid3X3, Maximize2, Minimize2, User,
    Folder, ExternalLink, Command, Keyboard
} from 'lucide-react';
import type { Task } from '../types';

// Analytics Events
interface AnalyticsEvent {
    event: string;
    dimensions: {
        user?: string;
        workspace?: string;
        card?: string;
        source?: string;
        time?: string;
        [key: string]: any;
    };
}

const trackEvent = (event: AnalyticsEvent) => {
    // In a real app, this would send to analytics service
    console.log('Analytics Event:', event);
    
    // Example: Google Analytics 4
    if (typeof window !== 'undefined' && (window as any).gtag) {
        (window as any).gtag('event', event.event, event.dimensions);
    }
};

// Keyboard Shortcuts
interface KeyboardShortcut {
    key: string;
    description: string;
    action: () => void;
}

// Types for modular card system
interface CardConfig {
    id: string;
    type: CardType;
    title: string;
    description: string;
    size: 'xs' | 'sm' | 'md' | 'lg';
    minCols: number;
    maxCols: number;
    minRows: number;
    maxRows: number;
    enabled: boolean;
    settings?: Record<string, any>;
}

type CardType = 
    | 'greeting' 
    | 'agenda' 
    | 'reminders' 
    | 'assigned-to-me' 
    | 'assigned-comments' 
    | 'mentions' 
    | 'lineup' 
    | 'recents' 
    | 'personal-list' 
    | 'my-work'
    | 'quick-stats'
    | 'recent-activity'
    | 'nearest-deadlines'
    | 'today-tasks'
    | 'urgent-tasks';

interface CardPosition {
    id: string;
    x: number;
    y: number;
    cols: number;
    rows: number;
}

interface HomeLayout {
    cards: CardPosition[];
    compactMode: boolean;
    greetingEnabled: boolean;
}

// Default card configurations
const DEFAULT_CARDS: CardConfig[] = [
    {
        id: 'greeting',
        type: 'greeting',
        title: 'خوشامدگویی',
        description: 'پیام خوشامدگویی و نکته روز',
        size: 'lg',
        minCols: 4,
        maxCols: 12,
        minRows: 1,
        maxRows: 2,
        enabled: true
    },
    {
        id: 'quick-stats',
        type: 'quick-stats',
        title: 'آمار سریع',
        description: 'آمار کلی پروژه‌ها و وظایف',
        size: 'lg',
        minCols: 12,
        maxCols: 12,
        minRows: 1,
        maxRows: 1,
        enabled: true
    },
    {
        id: 'agenda',
        type: 'agenda',
        title: 'برنامه روزانه',
        description: 'وظایف و رویدادهای امروز',
        size: 'md',
        minCols: 4,
        maxCols: 8,
        minRows: 2,
        maxRows: 4,
        enabled: true
    },
    {
        id: 'reminders',
        type: 'reminders',
        title: 'یادآوری‌ها',
        description: 'وظایف مهم و ددلاین‌ها',
        size: 'md',
        minCols: 4,
        maxCols: 8,
        minRows: 2,
        maxRows: 4,
        enabled: true
    },
    {
        id: 'assigned-to-me',
        type: 'assigned-to-me',
        title: 'وظایف من',
        description: 'وظایف اختصاص داده شده به شما',
        size: 'sm',
        minCols: 3,
        maxCols: 6,
        minRows: 2,
        maxRows: 3,
        enabled: true
    },
    {
        id: 'lineup',
        type: 'lineup',
        title: 'صف اولویت',
        description: 'صف اولویت شخصی',
        size: 'sm',
        minCols: 3,
        maxCols: 6,
        minRows: 2,
        maxRows: 3,
        enabled: true
    },
    {
        id: 'personal-list',
        type: 'personal-list',
        title: 'لیست شخصی',
        description: 'TODO شخصی مستقل',
        size: 'sm',
        minCols: 3,
        maxCols: 6,
        minRows: 2,
        maxRows: 3,
        enabled: true
    },
    {
        id: 'recents',
        type: 'recents',
        title: 'آخرین بازدیدها',
        description: 'آیتم‌های اخیراً بازشده',
        size: 'sm',
        minCols: 3,
        maxCols: 6,
        minRows: 2,
        maxRows: 3,
        enabled: true
    },
    {
        id: 'recent-activity',
        type: 'recent-activity',
        title: 'فعالیت اخیر',
        description: 'آخرین فعالیت‌های تیم',
        size: 'sm',
        minCols: 3,
        maxCols: 6,
        minRows: 2,
        maxRows: 3,
        enabled: true
    },
    {
        id: 'nearest-deadlines',
        type: 'nearest-deadlines',
        title: 'نزدیک‌ترین ددلاین‌ها',
        description: 'وظایف با ددلاین نزدیک',
        size: 'sm',
        minCols: 3,
        maxCols: 6,
        minRows: 2,
        maxRows: 3,
        enabled: true
    },
    {
        id: 'today-tasks',
        type: 'today-tasks',
        title: 'وظایف امروز',
        description: 'وظایف برنامه‌ریزی شده برای امروز',
        size: 'sm',
        minCols: 3,
        maxCols: 6,
        minRows: 2,
        maxRows: 3,
        enabled: true
    },
    {
        id: 'urgent-tasks',
        type: 'urgent-tasks',
        title: 'وظایف فوری',
        description: 'وظایف با اولویت بالا',
        size: 'lg',
        minCols: 12,
        maxCols: 12,
        minRows: 1,
        maxRows: 2,
        enabled: true
    }
];

// Default layout
const DEFAULT_LAYOUT: HomeLayout = {
    cards: [
        { id: 'greeting', x: 0, y: 0, cols: 12, rows: 1 },
        { id: 'quick-stats', x: 0, y: 1, cols: 12, rows: 1 },
        { id: 'agenda', x: 0, y: 2, cols: 6, rows: 3 },
        { id: 'reminders', x: 6, y: 2, cols: 6, rows: 3 },
        { id: 'assigned-to-me', x: 0, y: 5, cols: 4, rows: 2 },
        { id: 'recent-activity', x: 4, y: 5, cols: 4, rows: 2 },
        { id: 'nearest-deadlines', x: 8, y: 5, cols: 4, rows: 2 },
        { id: 'today-tasks', x: 0, y: 7, cols: 6, rows: 2 },
        { id: 'urgent-tasks', x: 0, y: 9, cols: 12, rows: 1 }
    ],
    compactMode: false,
    greetingEnabled: true
};

interface HomeViewProps {
  tasks: Task[];
}

// Utility functions
const isToday = (dateString?: string) => {
  if (!dateString) return false;
  const today = new Date();
  const date = new Date(dateString);
  return date.getDate() === today.getDate() &&
         date.getMonth() === today.getMonth() &&
         date.getFullYear() === today.getFullYear();
};

const isUpcoming = (dateString?: string) => {
  if (!dateString) return false;
  const today = new Date();
  const date = new Date(dateString);
  today.setHours(0, 0, 0, 0);
  return date > today;
};

const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return { text: 'صبح بخیر', emoji: '🌅' };
    if (hour < 17) return { text: 'ظهر بخیر', emoji: '☀️' };
    if (hour < 20) return { text: 'عصر بخیر', emoji: '🌆' };
    return { text: 'شب بخیر', emoji: '🌙' };
};

const getDailyTip = () => {
    const tips = [
        { text: 'اهداف روزانه رو یادداشت کن', emoji: '✍️' },
        { text: 'وظایف مهم رو اول انجام بده', emoji: '🎯' },
        { text: 'هر ساعت ۵ دقیقه استراحت کن', emoji: '☕' },
        { text: 'لیست وظایف رو مرتب کن', emoji: '📝' },
        { text: 'با تیم‌ت در ارتباط باش', emoji: '💬' }
    ];
    return tips[Math.floor(Math.random() * tips.length)];
};

const getPersianDate = () => {
    const now = new Date();
    const options: Intl.DateTimeFormatOptions = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    return now.toLocaleDateString('fa-IR', options);
};

// Card Components
const GreetingCard: React.FC = () => {
    const greeting = getGreeting();
    const dailyTip = getDailyTip();
    const persianDate = getPersianDate();

    return (
        <div className="flex items-center justify-between p-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-blue-100">
            <div className="flex items-center gap-4">
                <div className="text-4xl">{greeting.emoji}</div>
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">{greeting.text}!</h1>
                    <p className="text-sm text-gray-600">{persianDate}</p>
                </div>
            </div>
            <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                    <span>{dailyTip.emoji}</span>
                    <span>نکته روز: {dailyTip.text}</span>
                </div>
            </div>
        </div>
    );
};

const QuickStatsCard: React.FC<{ tasks: Task[] }> = ({ tasks }) => {
    const todaysTasks = tasks.filter(task => isToday(task.dueDate) && task.status !== 'Done');
    const upcomingTasks = tasks.filter(task => isUpcoming(task.dueDate) && task.status !== 'Done');
    const overdueTasks = tasks.filter(task => task.dueDate && new Date(task.dueDate) < new Date() && task.status !== 'Done');
    const completedToday = tasks.filter(task => isToday(task.dueDate) && task.status === 'Done');

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-sm font-medium text-gray-600">پروژه‌های فعال</p>
                        <p className="text-2xl font-bold text-gray-900 mt-1">3</p>
                        <p className="text-xs text-green-600 mt-1">+1 از دیروز</p>
                    </div>
                    <div className="p-2 bg-blue-100 rounded-lg">
                        <Users size={20} className="text-blue-600" />
                    </div>
                </div>
            </div>
            
            <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-sm font-medium text-gray-600">تکمیل شده</p>
                        <p className="text-2xl font-bold text-gray-900 mt-1">{completedToday.length}</p>
                        <p className="text-xs text-gray-500 mt-1">امروز</p>
                    </div>
                    <div className="p-2 bg-green-100 rounded-lg">
                        <CheckCircle size={20} className="text-green-600" />
                    </div>
                </div>
            </div>
            
            <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-sm font-medium text-gray-600">تأخیرها</p>
                        <p className="text-2xl font-bold text-gray-900 mt-1">{overdueTasks.length}</p>
                        <p className="text-xs text-red-600 mt-1">نیاز به توجه</p>
                    </div>
                    <div className="p-2 bg-red-100 rounded-lg">
                        <AlertTriangle size={20} className="text-red-600" />
                    </div>
                </div>
            </div>
            
            <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-sm font-medium text-gray-600">وظایف امروز</p>
                        <p className="text-2xl font-bold text-gray-900 mt-1">{todaysTasks.length}</p>
                        <p className="text-xs text-purple-600 mt-1">برنامه‌ریزی شده</p>
                    </div>
                    <div className="p-2 bg-purple-100 rounded-lg">
                        <Target size={20} className="text-purple-600" />
                    </div>
                </div>
            </div>
        </div>
    );
};

// Enhanced Agenda Card Component
const AgendaCard: React.FC<{ tasks: Task[] }> = ({ tasks }) => {
    const [view, setView] = useState<'list' | 'calendar'>('list');
    const [calendarConnected, setCalendarConnected] = useState(false);
    const [showCalendarConnect, setShowCalendarConnect] = useState(false);
    const [filterSources, setFilterSources] = useState({
        tasks: true,
        reminders: true,
        events: true
    });

    const todaysTasks = tasks.filter(task => isToday(task.dueDate) && task.status !== 'Done');
    const todaysReminders = []; // Mock reminders
    const todaysEvents = []; // Mock events

    const allItems = [
        ...todaysTasks.map(task => ({ ...task, type: 'task', source: 'internal' })),
        ...todaysReminders.map(reminder => ({ ...reminder, type: 'reminder', source: 'internal' })),
        ...todaysEvents.map(event => ({ ...event, type: 'event', source: 'google' }))
    ].filter(item => filterSources[item.type + 's']);

    const getSourceBadge = (source: string) => {
        const badges = {
            google: { color: 'bg-red-100 text-red-700', icon: '📅' },
            outlook: { color: 'bg-blue-100 text-blue-700', icon: '📧' },
            apple: { color: 'bg-gray-100 text-gray-700', icon: '🍎' },
            internal: { color: 'bg-green-100 text-green-700', icon: '⚡' }
        };
        return badges[source as keyof typeof badges] || badges.internal;
    };

    const getTypeIcon = (type: string) => {
        const icons = {
            task: <Target size={16} className="text-blue-500" />,
            reminder: <Bell size={16} className="text-orange-500" />,
            event: <Calendar size={16} className="text-purple-500" />
        };
        return icons[type as keyof typeof icons];
    };

    const handleEventJoin = (eventId: string) => {
        trackEvent({
            event: 'agenda_event_join_clicked',
            dimensions: {
                eventId,
                source: 'agenda_card'
            }
        });
        // Handle join event logic
    };

    return (
        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                    <Calendar size={20} className="text-blue-500" />
                    <h2 className="font-semibold text-lg text-gray-800">برنامه امروز</h2>
                </div>
                
                <div className="flex items-center gap-2">
                    {/* View Toggle */}
                    <div className="flex bg-gray-100 rounded-lg p-1">
                        <button
                            onClick={() => setView('list')}
                            className={`px-3 py-1 text-sm rounded-md transition-colors ${
                                view === 'list' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600'
                            }`}
                        >
                            لیست
                        </button>
                        <button
                            onClick={() => setView('calendar')}
                            className={`px-3 py-1 text-sm rounded-md transition-colors ${
                                view === 'calendar' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600'
                            }`}
                        >
                            تقویم
                        </button>
                    </div>

                    {/* Filter Toggle */}
                    <button
                        onClick={() => setShowCalendarConnect(!showCalendarConnect)}
                        className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                        title="فیلتر منابع"
                        aria-label="فیلتر منابع تقویم"
                    >
                        <Settings size={16} />
                    </button>
                </div>
            </div>

            {/* Calendar Connect Button */}
            {!calendarConnected && (
                <div className="mb-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <div className="flex items-center justify-between">
                        <div>
                            <h3 className="font-medium text-blue-900">اتصال تقویم</h3>
                            <p className="text-sm text-blue-700">تقویم‌های خود را متصل کنید تا رویدادها نمایش داده شوند</p>
                        </div>
                        <button
                            onClick={() => {
                                setCalendarConnected(true);
                                trackEvent({
                                    event: 'calendar_connected',
                                    dimensions: { source: 'agenda_card' }
                                });
                            }}
                            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
                        >
                            اتصال
                        </button>
                    </div>
                </div>
            )}

            {/* Filter Sources */}
            {showCalendarConnect && (
                <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-4">
                        <label className="flex items-center gap-2">
                            <input
                                type="checkbox"
                                checked={filterSources.tasks}
                                onChange={(e) => setFilterSources(prev => ({ ...prev, tasks: e.target.checked }))}
                                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                            />
                            <span className="text-sm text-gray-700">وظایف</span>
                        </label>
                        <label className="flex items-center gap-2">
                            <input
                                type="checkbox"
                                checked={filterSources.reminders}
                                onChange={(e) => setFilterSources(prev => ({ ...prev, reminders: e.target.checked }))}
                                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                            />
                            <span className="text-sm text-gray-700">یادآوری‌ها</span>
                        </label>
                        <label className="flex items-center gap-2">
                            <input
                                type="checkbox"
                                checked={filterSources.events}
                                onChange={(e) => setFilterSources(prev => ({ ...prev, events: e.target.checked }))}
                                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                            />
                            <span className="text-sm text-gray-700">رویدادها</span>
                        </label>
                    </div>
                </div>
            )}

            {/* Content */}
            {view === 'list' ? (
                <div className="space-y-3">
                    {allItems.length > 0 ? (
                        allItems.map((item, index) => (
                            <div
                                key={item.id}
                                className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors group cursor-move"
                                draggable
                                role="button"
                                tabIndex={0}
                                aria-label={`${item.title} - ${item.type}`}
                            >
                                {/* Drag Handle */}
                                <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                                    <GripVertical size={14} className="text-gray-400" />
                                </div>

                                {/* Type Icon */}
                                <div className="flex-shrink-0">
                                    {getTypeIcon(item.type)}
                                </div>

                                {/* Content */}
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2">
                                        <span className="font-medium text-gray-700 text-sm truncate">
                                            {item.title}
                                        </span>
                                        <span className={`text-xs px-2 py-0.5 rounded-full ${getSourceBadge(item.source).color}`}>
                                            {getSourceBadge(item.source).icon}
                                        </span>
                                    </div>
                                    {item.type === 'event' && (
                                        <div className="flex items-center gap-2 mt-1">
                                            <span className="text-xs text-gray-500">10:00 - 11:00</span>
                                            <button 
                                className="text-xs text-blue-600 hover:text-blue-700"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    handleEventJoin(item.id);
                                }}
                            >
                                پیوستن به جلسه
                            </button>
                                        </div>
                                    )}
                                </div>

                                {/* Actions */}
                                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button 
                                        className="p-1 text-gray-400 hover:text-gray-600 rounded"
                                        aria-label="تنظیمات"
                                    >
                                        <Settings size={14} />
                                    </button>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="text-center py-8">
                            <div className="text-4xl mb-2">📅</div>
                            <p className="text-gray-500 mb-2">هیچ رویدادی برای امروز ندارید</p>
                            <p className="text-sm text-gray-400 mb-4">تقویم خود را متصل کنید تا رویدادها نمایش داده شوند</p>
                            <button
                                onClick={() => setCalendarConnected(true)}
                                className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                            >
                                اتصال تقویم
                            </button>
                        </div>
                    )}
                </div>
            ) : (
                <div className="text-center py-8">
                    <div className="text-4xl mb-2">📅</div>
                    <p className="text-gray-500">نمایش تقویم</p>
                    <p className="text-sm text-gray-400">این ویژگی به زودی اضافه خواهد شد</p>
                </div>
            )}
        </div>
    );
};

// Enhanced Reminders Card Component
const RemindersCard: React.FC<{ tasks: Task[] }> = ({ tasks }) => {
    const [activeTab, setActiveTab] = useState<'all' | 'done' | 'delegated'>('all');
    const [showQuickAdd, setShowQuickAdd] = useState(false);

    const reminders = [
        { id: '1', title: 'تماس با مشتری', due: '10:00', status: 'today', priority: 'high', recurring: false },
        { id: '2', title: 'ارسال گزارش', due: '14:00', status: 'overdue', priority: 'medium', recurring: true },
        { id: '3', title: 'بررسی ایمیل‌ها', due: '16:00', status: 'next', priority: 'low', recurring: false },
    ];

    const filteredReminders = reminders.filter(reminder => {
        if (activeTab === 'done') return reminder.status === 'done';
        if (activeTab === 'delegated') return reminder.status === 'delegated';
        return true;
    });

    const getStatusCount = (status: string) => {
        return reminders.filter(r => r.status === status).length;
    };

    const getPriorityColor = (priority: string) => {
        const colors = {
            high: 'text-red-600 bg-red-100',
            medium: 'text-orange-600 bg-orange-100',
            low: 'text-green-600 bg-green-100'
        };
        return colors[priority as keyof typeof colors];
    };

    return (
        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                    <Zap size={20} className="text-orange-500" />
                    <h2 className="font-semibold text-lg text-gray-800">یادآوری‌ها</h2>
                </div>
                
                <button
                    onClick={() => setShowQuickAdd(!showQuickAdd)}
                    className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                    title="افزودن سریع"
                >
                    <Plus size={16} />
                </button>
            </div>

            {/* Quick Add */}
            {showQuickAdd && (
                <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                    <input
                        type="text"
                        placeholder="یادآوری جدید..."
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                </div>
            )}

            {/* Tabs */}
            <div className="flex border-b border-gray-200 mb-4">
                <button
                    onClick={() => setActiveTab('all')}
                    className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
                        activeTab === 'all' ? 'border-orange-500 text-orange-600' : 'border-transparent text-gray-500 hover:text-gray-700'
                    }`}
                >
                    همه
                </button>
                <button
                    onClick={() => setActiveTab('done')}
                    className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
                        activeTab === 'done' ? 'border-orange-500 text-orange-600' : 'border-transparent text-gray-500 hover:text-gray-700'
                    }`}
                >
                    تکمیل شده
                </button>
                <button
                    onClick={() => setActiveTab('delegated')}
                    className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
                        activeTab === 'delegated' ? 'border-orange-500 text-orange-600' : 'border-transparent text-gray-500 hover:text-gray-700'
                    }`}
                >
                    محول شده
                </button>
            </div>

            {/* Three Column Layout */}
            <div className="grid grid-cols-3 gap-4">
                {/* Today */}
                <div className="space-y-2">
                    <div className="flex items-center justify-between">
                        <h3 className="text-sm font-medium text-gray-700">امروز</h3>
                        <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
                            {getStatusCount('today')}
                        </span>
                    </div>
                    <div className="space-y-2">
                        {filteredReminders.filter(r => r.status === 'today').map(reminder => (
                            <div
                                key={reminder.id}
                                className="p-2 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors group cursor-move"
                                draggable
                            >
                                <div className="flex items-center justify-between">
                                    <span className="text-sm text-gray-700">{reminder.title}</span>
                                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button className="p-1 text-gray-400 hover:text-gray-600 rounded">
                                            <CheckCircle size={12} />
                                        </button>
                                        <button className="p-1 text-gray-400 hover:text-gray-600 rounded">
                                            <Settings size={12} />
                                        </button>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2 mt-1">
                                    <span className="text-xs text-gray-500">{reminder.due}</span>
                                    <span className={`text-xs px-1 py-0.5 rounded ${getPriorityColor(reminder.priority)}`}>
                                        {reminder.priority}
                                    </span>
                                    {reminder.recurring && (
                                        <span className="text-xs text-purple-600 bg-purple-100 px-1 py-0.5 rounded">
                                            🔄
                                        </span>
                                    )}
                                </div>
                            </div>
                        ))}
                        <button className="w-full p-2 text-xs text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
                            + افزودن
                        </button>
                    </div>
                </div>

                {/* Overdue */}
                <div className="space-y-2">
                    <div className="flex items-center justify-between">
                        <h3 className="text-sm font-medium text-gray-700">تأخیر خورده</h3>
                        <span className="text-xs bg-red-100 text-red-700 px-2 py-1 rounded-full">
                            {getStatusCount('overdue')}
                        </span>
                    </div>
                    <div className="space-y-2">
                        {filteredReminders.filter(r => r.status === 'overdue').map(reminder => (
                            <div
                                key={reminder.id}
                                className="p-2 bg-red-50 rounded-lg hover:bg-red-100 transition-colors group cursor-move"
                                draggable
                            >
                                <div className="flex items-center justify-between">
                                    <span className="text-sm text-gray-700">{reminder.title}</span>
                                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button className="p-1 text-gray-400 hover:text-gray-600 rounded">
                                            <CheckCircle size={12} />
                                        </button>
                                        <button className="p-1 text-gray-400 hover:text-gray-600 rounded">
                                            <Settings size={12} />
                                        </button>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2 mt-1">
                                    <span className="text-xs text-red-600">{reminder.due}</span>
                                    <span className={`text-xs px-1 py-0.5 rounded ${getPriorityColor(reminder.priority)}`}>
                                        {reminder.priority}
                                    </span>
                                </div>
                            </div>
                        ))}
                        <button className="w-full p-2 text-xs text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
                            + افزودن
                        </button>
                    </div>
                </div>

                {/* Next */}
                <div className="space-y-2">
                    <div className="flex items-center justify-between">
                        <h3 className="text-sm font-medium text-gray-700">بعدی</h3>
                        <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">
                            {getStatusCount('next')}
                        </span>
                    </div>
                    <div className="space-y-2">
                        {filteredReminders.filter(r => r.status === 'next').map(reminder => (
                            <div
                                key={reminder.id}
                                className="p-2 bg-green-50 rounded-lg hover:bg-green-100 transition-colors group cursor-move"
                                draggable
                            >
                                <div className="flex items-center justify-between">
                                    <span className="text-sm text-gray-700">{reminder.title}</span>
                                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button className="p-1 text-gray-400 hover:text-gray-600 rounded">
                                            <CheckCircle size={12} />
                                        </button>
                                        <button className="p-1 text-gray-400 hover:text-gray-600 rounded">
                                            <Settings size={12} />
                                        </button>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2 mt-1">
                                    <span className="text-xs text-gray-500">{reminder.due}</span>
                                    <span className={`text-xs px-1 py-0.5 rounded ${getPriorityColor(reminder.priority)}`}>
                                        {reminder.priority}
                                    </span>
                                </div>
                            </div>
                        ))}
                        <button className="w-full p-2 text-xs text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
                            + افزودن
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

// Enhanced Assigned to Me Card Component
const AssignedToMeCard: React.FC<{ tasks: Task[] }> = ({ tasks }) => {
    const [sortBy, setSortBy] = useState<'dueDate' | 'priority' | 'status'>('dueDate');
    const [filterStatus, setFilterStatus] = useState<string>('all');
    const [filterPriority, setFilterPriority] = useState<string>('all');

    const myTasks = tasks.filter(task => task.assignee === 'مدیر سیستم');
    
    const filteredTasks = myTasks.filter(task => {
        if (filterStatus !== 'all' && task.status !== filterStatus) return false;
        if (filterPriority !== 'all' && task.priority !== filterPriority) return false;
        return true;
    }).sort((a, b) => {
        switch (sortBy) {
            case 'dueDate':
                return new Date(a.dueDate || '').getTime() - new Date(b.dueDate || '').getTime();
            case 'priority':
                const priorityOrder = { 'High': 3, 'Medium': 2, 'Low': 1 };
                return (priorityOrder[a.priority as keyof typeof priorityOrder] || 0) - 
                       (priorityOrder[b.priority as keyof typeof priorityOrder] || 0);
            case 'status':
                return a.status.localeCompare(b.status);
            default:
                return 0;
        }
    });

    const getPriorityColor = (priority: string) => {
        const colors = {
            'High': 'text-red-600 bg-red-100',
            'Medium': 'text-orange-600 bg-orange-100',
            'Low': 'text-green-600 bg-green-100'
        };
        return colors[priority as keyof typeof colors];
    };

    const getStatusColor = (status: string) => {
        const colors = {
            'Todo': 'text-gray-600 bg-gray-100',
            'In Progress': 'text-blue-600 bg-blue-100',
            'Done': 'text-green-600 bg-green-100',
            'Backlog': 'text-purple-600 bg-purple-100'
        };
        return colors[status as keyof typeof colors];
    };

    return (
        <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
            {/* Header */}
            <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                    <User size={16} className="text-green-500" />
                    <h3 className="font-semibold text-base text-gray-800">وظایف من</h3>
                </div>
                
                <div className="flex items-center gap-1">
                    <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value as any)}
                        className="text-xs border border-gray-300 rounded px-2 py-1 focus:ring-1 focus:ring-blue-500"
                    >
                        <option value="dueDate">تاریخ</option>
                        <option value="priority">اولویت</option>
                        <option value="status">وضعیت</option>
                    </select>
                </div>
            </div>

            {/* Filters */}
            <div className="flex items-center gap-2 mb-3">
                <select
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                    className="text-xs border border-gray-300 rounded px-2 py-1 focus:ring-1 focus:ring-blue-500"
                >
                    <option value="all">همه وضعیت‌ها</option>
                    <option value="Todo">در انتظار</option>
                    <option value="In Progress">در حال انجام</option>
                    <option value="Done">تکمیل شده</option>
                </select>
                
                <select
                    value={filterPriority}
                    onChange={(e) => setFilterPriority(e.target.value)}
                    className="text-xs border border-gray-300 rounded px-2 py-1 focus:ring-1 focus:ring-blue-500"
                >
                    <option value="all">همه اولویت‌ها</option>
                    <option value="High">بالا</option>
                    <option value="Medium">متوسط</option>
                    <option value="Low">پایین</option>
                </select>
            </div>

            {/* Tasks List */}
            <div className="space-y-2">
                {filteredTasks.slice(0, 5).map(task => (
                    <div
                        key={task.id}
                        className="p-2 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors group cursor-move"
                        draggable
                    >
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2 flex-1 min-w-0">
                                <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                                <span className="text-sm text-gray-700 truncate">{task.title}</span>
                            </div>
                            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button className="p-1 text-gray-400 hover:text-green-600 rounded">
                                    <CheckCircle size={12} />
                                </button>
                                <button className="p-1 text-gray-400 hover:text-blue-600 rounded">
                                    <Calendar size={12} />
                                </button>
                                <button className="p-1 text-gray-400 hover:text-gray-600 rounded">
                                    <Settings size={12} />
                                </button>
                            </div>
                        </div>
                        <div className="flex items-center gap-2 mt-1">
                            <span className={`text-xs px-1 py-0.5 rounded ${getPriorityColor(task.priority)}`}>
                                {task.priority}
                            </span>
                            <span className={`text-xs px-1 py-0.5 rounded ${getStatusColor(task.status)}`}>
                                {task.status}
                            </span>
                            {task.dueDate && (
                                <span className="text-xs text-gray-500">
                                    {new Date(task.dueDate).toLocaleDateString('fa-IR', { month: 'short', day: 'numeric' })}
                                </span>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            {filteredTasks.length === 0 && (
                <div className="text-center py-4">
                    <p className="text-sm text-gray-500">هیچ وظیفه‌ای یافت نشد</p>
                </div>
            )}
        </div>
    );
};

// LineUp Card Component
const LineUpCard: React.FC = () => {
    const [items, setItems] = useState([
        { id: '1', title: 'بررسی ایمیل‌های مهم', priority: 'high', due: 'today' },
        { id: '2', title: 'تماس با تیم توسعه', priority: 'medium', due: 'today' },
        { id: '3', title: 'آماده‌سازی ارائه', priority: 'low', due: 'this-week' },
    ]);
    const [maxItems, setMaxItems] = useState(5);

    const todayCount = items.filter(item => item.due === 'today').length;
    const weekCount = items.filter(item => item.due === 'this-week').length;

    const getPriorityColor = (priority: string) => {
        const colors = {
            high: 'border-red-300 bg-red-50',
            medium: 'border-orange-300 bg-orange-50',
            low: 'border-green-300 bg-green-50'
        };
        return colors[priority as keyof typeof colors];
    };

    return (
        <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
            {/* Header */}
            <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                    <Target size={16} className="text-purple-500" />
                    <h3 className="font-semibold text-base text-gray-800">صف اولویت</h3>
                </div>
                
                <div className="flex items-center gap-2">
                    <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded-full">
                        {todayCount} امروز
                    </span>
                    <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
                        {weekCount} این هفته
                    </span>
                </div>
            </div>

            {/* Settings */}
            <div className="mb-3 p-2 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-600">حداکثر آیتم‌های امروز:</span>
                    <input
                        type="number"
                        value={maxItems}
                        onChange={(e) => setMaxItems(parseInt(e.target.value) || 5)}
                        className="w-12 text-xs border border-gray-300 rounded px-1 py-0.5 text-center"
                        min="1"
                        max="10"
                    />
                </div>
                {todayCount > maxItems && (
                    <div className="mt-1 text-xs text-red-600">
                        ⚠️ تعداد آیتم‌های امروز بیشتر از حد مجاز است
                    </div>
                )}
            </div>

            {/* Drop Zone */}
            <div className="mb-3 p-3 border-2 border-dashed border-gray-300 rounded-lg bg-gray-50 text-center">
                <p className="text-xs text-gray-500">آیتم‌ها را اینجا رها کنید</p>
            </div>

            {/* Items List */}
            <div className="space-y-2">
                {items.map((item, index) => (
                    <div
                        key={item.id}
                        className={`p-2 rounded-lg border ${getPriorityColor(item.priority)} group cursor-move`}
                        draggable
                    >
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2 flex-1 min-w-0">
                                <span className="text-xs text-gray-500 w-4 text-center">{index + 1}</span>
                                <span className="text-sm text-gray-700 truncate">{item.title}</span>
                            </div>
                            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button className="p-1 text-gray-400 hover:text-gray-600 rounded">
                                    <CheckCircle size={12} />
                                </button>
                                <button className="p-1 text-gray-400 hover:text-gray-600 rounded">
                                    <Settings size={12} />
                                </button>
                            </div>
                        </div>
                        <div className="flex items-center gap-2 mt-1">
                            <span className={`text-xs px-1 py-0.5 rounded ${
                                item.priority === 'high' ? 'bg-red-200 text-red-700' :
                                item.priority === 'medium' ? 'bg-orange-200 text-orange-700' :
                                'bg-green-200 text-green-700'
                            }`}>
                                {item.priority}
                            </span>
                            <span className="text-xs text-gray-500">
                                {item.due === 'today' ? 'امروز' : 'این هفته'}
                            </span>
                        </div>
                    </div>
                ))}
            </div>

            {items.length === 0 && (
                <div className="text-center py-4">
                    <p className="text-sm text-gray-500">صف اولویت خالی است</p>
                    <p className="text-xs text-gray-400">آیتم‌ها را از کارت‌های دیگر بکشید</p>
                </div>
            )}
        </div>
    );
};

// Personal List Card Component
const PersonalListCard: React.FC = () => {
    const [items, setItems] = useState([
        { id: '1', title: 'خرید کتاب جدید', completed: false, notes: 'کتاب React Advanced', due: null },
        { id: '2', title: 'تماس با دوستان', completed: true, notes: '', due: '2024-01-15' },
        { id: '3', title: 'بررسی پروژه‌های جدید', completed: false, notes: 'GitHub trending', due: null },
    ]);
    const [showAddForm, setShowAddForm] = useState(false);
    const [newItem, setNewItem] = useState({ title: '', notes: '', due: '' });

    const addItem = () => {
        if (newItem.title.trim()) {
            setItems(prev => [...prev, {
                id: Date.now().toString(),
                title: newItem.title,
                notes: newItem.notes,
                due: newItem.due || null,
                completed: false
            }]);
            setNewItem({ title: '', notes: '', due: '' });
            setShowAddForm(false);
        }
    };

    const toggleItem = (id: string) => {
        setItems(prev => prev.map(item => 
            item.id === id ? { ...item, completed: !item.completed } : item
        ));
    };

    return (
        <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
            {/* Header */}
            <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                    <FileText size={16} className="text-indigo-500" />
                    <h3 className="font-semibold text-base text-gray-800">لیست شخصی</h3>
                </div>
                
                <button
                    onClick={() => setShowAddForm(!showAddForm)}
                    className="p-1 text-gray-400 hover:text-indigo-600 rounded transition-colors"
                >
                    <Plus size={16} />
                </button>
            </div>

            {/* Add Form */}
            {showAddForm && (
                <div className="mb-3 p-3 bg-gray-50 rounded-lg">
                    <input
                        type="text"
                        placeholder="عنوان آیتم..."
                        value={newItem.title}
                        onChange={(e) => setNewItem(prev => ({ ...prev, title: e.target.value }))}
                        className="w-full mb-2 px-2 py-1 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-indigo-500"
                    />
                    <input
                        type="text"
                        placeholder="یادداشت (اختیاری)..."
                        value={newItem.notes}
                        onChange={(e) => setNewItem(prev => ({ ...prev, notes: e.target.value }))}
                        className="w-full mb-2 px-2 py-1 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-indigo-500"
                    />
                    <input
                        type="date"
                        value={newItem.due}
                        onChange={(e) => setNewItem(prev => ({ ...prev, due: e.target.value }))}
                        className="w-full mb-2 px-2 py-1 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-indigo-500"
                    />
                    <div className="flex items-center gap-2">
                        <button
                            onClick={addItem}
                            className="px-3 py-1 bg-indigo-600 text-white text-sm rounded hover:bg-indigo-700 transition-colors"
                        >
                            افزودن
                        </button>
                        <button
                            onClick={() => setShowAddForm(false)}
                            className="px-3 py-1 text-gray-600 text-sm hover:text-gray-800 transition-colors"
                        >
                            لغو
                        </button>
                    </div>
                </div>
            )}

            {/* Items List */}
            <div className="space-y-2">
                {items.map(item => (
                    <div
                        key={item.id}
                        className={`p-2 rounded-lg border ${item.completed ? 'bg-green-50 border-green-200' : 'bg-gray-50 border-gray-200'} group cursor-move`}
                        draggable
                    >
                        <div className="flex items-start gap-2">
                            <input
                                type="checkbox"
                                checked={item.completed}
                                onChange={() => toggleItem(item.id)}
                                className="mt-0.5 w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
                            />
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between">
                                    <span className={`text-sm ${item.completed ? 'line-through text-gray-500' : 'text-gray-700'}`}>
                                        {item.title}
                                    </span>
                                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button className="p-1 text-gray-400 hover:text-indigo-600 rounded">
                                            <Target size={12} />
                                        </button>
                                        <button className="p-1 text-gray-400 hover:text-gray-600 rounded">
                                            <Settings size={12} />
                                        </button>
                                    </div>
                                </div>
                                {item.notes && (
                                    <p className="text-xs text-gray-500 mt-1">{item.notes}</p>
                                )}
                                {item.due && (
                                    <span className="text-xs text-gray-500 mt-1 block">
                                        تاریخ: {new Date(item.due).toLocaleDateString('fa-IR')}
                                    </span>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {items.length === 0 && (
                <div className="text-center py-4">
                    <p className="text-sm text-gray-500">لیست شخصی خالی است</p>
                    <button
                        onClick={() => setShowAddForm(true)}
                        className="text-xs text-indigo-600 hover:text-indigo-700 mt-1"
                    >
                        افزودن آیتم جدید
                    </button>
                </div>
            )}
        </div>
    );
};

// Recents Card Component
const RecentsCard: React.FC = () => {
    const [groupBy, setGroupBy] = useState<'date' | 'type'>('date');

    const recents = [
        { id: '1', title: 'پروژه طراحی وب', type: 'project', lastOpened: '2024-01-15T10:30:00', url: '#' },
        { id: '2', title: 'وظیفه: توسعه API', type: 'task', lastOpened: '2024-01-15T09:15:00', url: '#' },
        { id: '3', title: 'مستندات پروژه', type: 'doc', lastOpened: '2024-01-14T16:45:00', url: '#' },
        { id: '4', title: 'گزارش ماهانه', type: 'doc', lastOpened: '2024-01-14T14:20:00', url: '#' },
    ];

    const getTypeIcon = (type: string) => {
        const icons = {
            project: <Folder size={14} className="text-blue-500" />,
            task: <Target size={14} className="text-green-500" />,
            doc: <FileText size={14} className="text-purple-500" />
        };
        return icons[type as keyof typeof icons];
    };

    const getRelativeTime = (dateString: string) => {
        const date = new Date(dateString);
        const now = new Date();
        const diffMs = now.getTime() - date.getTime();
        const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
        const diffDays = Math.floor(diffHours / 24);

        if (diffDays > 0) return `${diffDays} روز پیش`;
        if (diffHours > 0) return `${diffHours} ساعت پیش`;
        return 'کمتر از یک ساعت پیش';
    };

    const groupedRecents = groupBy === 'date' 
        ? {
            'امروز': recents.filter(item => new Date(item.lastOpened).toDateString() === new Date().toDateString()),
            'دیروز': recents.filter(item => {
                const yesterday = new Date();
                yesterday.setDate(yesterday.getDate() - 1);
                return new Date(item.lastOpened).toDateString() === yesterday.toDateString();
            }),
            'این هفته': recents.filter(item => {
                const weekAgo = new Date();
                weekAgo.setDate(weekAgo.getDate() - 7);
                return new Date(item.lastOpened) > weekAgo;
            })
        }
        : {
            'پروژه‌ها': recents.filter(item => item.type === 'project'),
            'وظایف': recents.filter(item => item.type === 'task'),
            'مستندات': recents.filter(item => item.type === 'doc')
        };

    return (
        <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
            {/* Header */}
            <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                    <Clock size={16} className="text-gray-500" />
                    <h3 className="font-semibold text-base text-gray-800">آخرین بازدیدها</h3>
                </div>
                
                <select
                    value={groupBy}
                    onChange={(e) => setGroupBy(e.target.value as 'date' | 'type')}
                    className="text-xs border border-gray-300 rounded px-2 py-1 focus:ring-1 focus:ring-blue-500"
                >
                    <option value="date">گروه‌بندی بر اساس تاریخ</option>
                    <option value="type">گروه‌بندی بر اساس نوع</option>
                </select>
            </div>

            {/* Recents List */}
            <div className="space-y-3">
                {Object.entries(groupedRecents).map(([group, items]) => (
                    items.length > 0 && (
                        <div key={group}>
                            <h4 className="text-xs font-medium text-gray-600 mb-2">{group}</h4>
                            <div className="space-y-1">
                                {items.map(item => (
                                    <div
                                        key={item.id}
                                        className="flex items-center gap-2 p-2 hover:bg-gray-50 rounded-lg group cursor-pointer"
                                    >
                                        <div className="flex-shrink-0">
                                            {getTypeIcon(item.type)}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm text-gray-700 truncate">{item.title}</p>
                                            <p className="text-xs text-gray-500">{getRelativeTime(item.lastOpened)}</p>
                                        </div>
                                        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button
                                                onClick={() => navigator.clipboard.writeText(item.url)}
                                                className="p-1 text-gray-400 hover:text-gray-600 rounded"
                                                title="کپی لینک"
                                            >
                                                <FileText size={12} />
                                            </button>
                                            <button
                                                onClick={() => window.open(item.url, '_blank')}
                                                className="p-1 text-gray-400 hover:text-gray-600 rounded"
                                                title="باز کردن در تب جدید"
                                            >
                                                <ExternalLink size={12} />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )
                ))}
            </div>

            {recents.length === 0 && (
                <div className="text-center py-4">
                    <p className="text-sm text-gray-500">هیچ آیتم اخیری وجود ندارد</p>
                </div>
            )}
        </div>
    );
};

const RecentActivityCard: React.FC = () => {
const recentActivity = [
    { user: 'سارا رضایی', action: 'وظیفه "طراحی لوگو" را تکمیل کرد.', time: '۲ ساعت پیش', icon: <CheckCircle size={16} className="text-green-500" /> },
    { user: 'علی احمدی', action: 'نظری روی وظیفه "توسعه API" ثبت کرد.', time: '۵ ساعت پیش', icon: <MessageSquare size={16} className="text-blue-500" /> },
    { user: 'مریم محمدی', action: 'وظیفه "ایجاد کمپین تبلیغاتی" را به فردا موکول کرد.', time: 'دیروز', icon: <Clock size={16} className="text-orange-500" /> },
];

    return (
        <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
            <h3 className="font-semibold text-base flex items-center gap-2 text-gray-800 mb-3">
                <Activity size={16} className="text-purple-500" />
                فعالیت اخیر
            </h3>
            <ul className="space-y-3">
                {recentActivity.map((item, index) => (
                    <li key={index} className="flex items-start gap-2">
                        <div className="flex-shrink-0 mt-1">{item.icon}</div>
        <div>
                            <p className="text-gray-700 text-sm">{item.action}</p>
                            <span className="text-xs text-gray-500">{item.time}</span>
                        </div>
                    </li>
                                    ))}
                                </ul>
                    </div>
    );
};

const NearestDeadlinesCard: React.FC<{ tasks: Task[] }> = ({ tasks }) => {
    const upcomingTasks = tasks.filter(task => isUpcoming(task.dueDate) && task.status !== 'Done')
        .sort((a, b) => new Date(a.dueDate!).getTime() - new Date(b.dueDate!).getTime())
        .slice(0, 3);

    return (
        <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
            <h3 className="font-semibold text-base flex items-center gap-2 text-gray-800 mb-3">
                <AlertTriangle size={16} className="text-red-500" />
                نزدیک‌ترین ددلاین‌ها
            </h3>
            <ul className="space-y-2">
                                    {upcomingTasks.map(task => (
                    <li key={task.id} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                        <span className="text-sm text-gray-700">{task.title}</span>
                        <span className="text-xs text-red-600 font-bold bg-red-100 px-2 py-0.5 rounded">
                            {new Date(task.dueDate!).toLocaleDateString('fa-IR', { month: 'short', day: 'numeric' })}
                        </span>
                                        </li>
                                    ))}
                                </ul>
        </div>
    );
};

const TodayTasksCard: React.FC<{ tasks: Task[] }> = ({ tasks }) => {
    const todaysTasks = tasks.filter(task => isToday(task.dueDate) && task.status !== 'Done').slice(0, 3);

    return (
        <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
            <h3 className="font-semibold text-base flex items-center gap-2 text-gray-800 mb-3">
                <Target size={16} className="text-blue-500" />
                وظایف امروز
            </h3>
            <ul className="space-y-2">
                {todaysTasks.map(task => (
                    <li key={task.id} className="flex items-center gap-2 p-2 bg-gray-50 rounded">
                        <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                        <span className="text-sm text-gray-700">{task.title}</span>
                    </li>
                ))}
            </ul>
        </div>
    );
};

const UrgentTasksCard: React.FC = () => {
    return (
        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
            <h2 className="font-semibold text-lg flex items-center gap-2 text-gray-800 mb-6">
                <Plus size={20} className="text-green-500" />
                وظایف فوری
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <button className="flex items-center gap-3 p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-green-400 hover:bg-green-50 transition-all duration-300">
                    <Plus size={20} className="text-green-500" />
                    <div className="text-right">
                        <p className="font-medium text-gray-700">وظیفه جدید</p>
                        <p className="text-xs text-gray-500">ایجاد وظیفه جدید</p>
                    </div>
                </button>
                
                <button className="flex items-center gap-3 p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-400 hover:bg-blue-50 transition-all duration-300">
                    <Users size={20} className="text-blue-500" />
                    <div className="text-right">
                        <p className="font-medium text-gray-700">جلسه جدید</p>
                        <p className="text-xs text-gray-500">برنامه‌ریزی جلسه</p>
                    </div>
                </button>
                
                <button className="flex items-center gap-3 p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-purple-400 hover:bg-purple-50 transition-all duration-300">
                    <FileText size={20} className="text-purple-500" />
                    <div className="text-right">
                        <p className="font-medium text-gray-700">یادداشت سریع</p>
                        <p className="text-xs text-gray-500">ثبت یادداشت</p>
                    </div>
                </button>
            </div>
        </div>
    );
};

interface HomeViewProps {
    tasks: Task[];
}

// Main HomeView Component
export const HomeView: React.FC<HomeViewProps> = ({ tasks }) => {
    const [layout, setLayout] = useState<HomeLayout>(DEFAULT_LAYOUT);
    const [cards, setCards] = useState<CardConfig[]>(DEFAULT_CARDS);
    const [showManageCards, setShowManageCards] = useState(false);
    const [draggedCard, setDraggedCard] = useState<string | null>(null);
    const [resizingCard, setResizingCard] = useState<string | null>(null);
    const [showKeyboardShortcuts, setShowKeyboardShortcuts] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    
    const searchInputRef = useRef<HTMLInputElement>(null);
    const commandPaletteRef = useRef<HTMLDivElement>(null);

    // Keyboard Shortcuts
    const keyboardShortcuts: KeyboardShortcut[] = [
        {
            key: '⌘/Ctrl + K',
            description: 'پالت فرمان',
            action: () => setShowKeyboardShortcuts(true)
        },
        {
            key: '/',
            description: 'جستجو',
            action: () => searchInputRef.current?.focus()
        },
        {
            key: 'N',
            description: 'ساخت سریع',
            action: () => {/* Quick create action */}
        },
        {
            key: 'G',
            description: 'رفتن به Agenda',
            action: () => {/* Navigate to agenda */}
        },
        {
            key: 'R',
            description: 'ایجاد Reminder',
            action: () => {/* Create reminder */}
        },
        {
            key: 'L',
            description: 'باز کردن LineUp',
            action: () => {/* Open lineup */}
        },
        {
            key: 'I',
            description: 'رفتن به Inbox',
            action: () => {/* Navigate to inbox */}
        }
    ];

    // Handle keyboard shortcuts
    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            // Command palette
            if ((event.metaKey || event.ctrlKey) && event.key === 'k') {
                event.preventDefault();
                setShowKeyboardShortcuts(true);
                trackEvent({
                    event: 'command_palette_opened',
                    dimensions: { source: 'keyboard' }
                });
            }

            // Search
            if (event.key === '/' && !event.metaKey && !event.ctrlKey) {
                event.preventDefault();
                searchInputRef.current?.focus();
                trackEvent({
                    event: 'search_triggered',
                    dimensions: { source: 'keyboard' }
                });
            }

            // Quick actions
            if (!event.metaKey && !event.ctrlKey && !event.altKey) {
                switch (event.key.toLowerCase()) {
                    case 'n':
                        // Quick create
                        break;
                    case 'g':
                        // Go to agenda
                        break;
                    case 'r':
                        // Create reminder
                        break;
                    case 'l':
                        // Open lineup
                        break;
                    case 'i':
                        // Go to inbox
                        break;
                }
            }

            // Escape to close modals
            if (event.key === 'Escape') {
                setShowManageCards(false);
                setShowKeyboardShortcuts(false);
            }
        };

        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, []);

    // Load layout from localStorage with error handling
    useEffect(() => {
        const loadLayout = async () => {
            try {
                const savedLayout = localStorage.getItem('homeLayout');
                if (savedLayout) {
                    const parsedLayout = JSON.parse(savedLayout);
                    setLayout(parsedLayout);
                    trackEvent({
                        event: 'layout_loaded',
                        dimensions: { source: 'localStorage' }
                    });
                }
            } catch (error) {
                console.error('Error loading layout:', error);
                trackEvent({
                    event: 'layout_load_error',
                    dimensions: { error: error.message }
                });
            }
        };

        loadLayout();
    }, []);

    // Save layout to localStorage with debouncing
    useEffect(() => {
        const timeoutId = setTimeout(() => {
            try {
                localStorage.setItem('homeLayout', JSON.stringify(layout));
                trackEvent({
                    event: 'layout_saved',
                    dimensions: { source: 'localStorage' }
                });
            } catch (error) {
                console.error('Error saving layout:', error);
                trackEvent({
                    event: 'layout_save_error',
                    dimensions: { error: error.message }
                });
            }
        }, 500);

        return () => clearTimeout(timeoutId);
    }, [layout]);

    // Handle card reordering with analytics
    const handleCardReorder = useCallback((cardId: string, newPosition: { x: number; y: number; cols: number; rows: number }) => {
        setLayout(prev => ({
            ...prev,
            cards: prev.cards.map(card => 
                card.id === cardId ? { ...card, ...newPosition } : card
            )
        }));

        trackEvent({
            event: 'home_card_reordered',
            dimensions: {
                card: cardId,
                source: 'drag_drop',
                time: new Date().toISOString()
            }
        });
    }, []);

    // Handle card resizing with analytics
    const handleCardResize = useCallback((cardId: string, newSize: { cols: number; rows: number }) => {
        setLayout(prev => ({
            ...prev,
            cards: prev.cards.map(card => 
                card.id === cardId ? { ...card, ...newSize } : card
            )
        }));

        trackEvent({
            event: 'home_card_resized',
            dimensions: {
                card: cardId,
                source: 'resize_handle',
                time: new Date().toISOString()
            }
        });
    }, []);

    // Enhanced card rendering with error boundaries
    const renderCard = useCallback((cardId: string) => {
        const cardConfig = cards.find(c => c.id === cardId);
        if (!cardConfig || !cardConfig.enabled) return null;

        const cardProps = { tasks };

        try {
            switch (cardConfig.type) {
                case 'greeting':
                    return layout.greetingEnabled ? <GreetingCard /> : null;
                case 'quick-stats':
                    return <QuickStatsCard {...cardProps} />;
                case 'agenda':
                    return <AgendaCard {...cardProps} />;
                case 'reminders':
                    return <RemindersCard {...cardProps} />;
                case 'assigned-to-me':
                    return <AssignedToMeCard {...cardProps} />;
                case 'lineup':
                    return <LineUpCard />;
                case 'personal-list':
                    return <PersonalListCard />;
                case 'recents':
                    return <RecentsCard />;
                case 'recent-activity':
                    return <RecentActivityCard />;
                case 'nearest-deadlines':
                    return <NearestDeadlinesCard {...cardProps} />;
                case 'today-tasks':
                    return <TodayTasksCard {...cardProps} />;
                case 'urgent-tasks':
                    return <UrgentTasksCard />;
                default:
                    return null;
            }
        } catch (error) {
            console.error(`Error rendering card ${cardId}:`, error);
            trackEvent({
                event: 'card_render_error',
                dimensions: {
                    card: cardId,
                    error: error.message
                }
            });
            
            // Fallback error card
            return (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <div className="flex items-center gap-2 text-red-700">
                        <AlertTriangle size={16} />
                        <span className="text-sm">خطا در بارگذاری کارت</span>
                    </div>
                    <p className="text-xs text-red-600 mt-1">
                        لطفاً صفحه را بارگذاری مجدد کنید
                    </p>
                </div>
            );
        }
    }, [cards, layout.greetingEnabled, tasks]);

    // Performance optimization: Memoized grid classes
    const getGridClasses = useCallback(() => {
        return 'grid grid-cols-12 gap-6 p-6';
    }, []);

    const getCardClasses = useCallback((cols: number, rows: number) => {
        const colClasses = {
            1: 'col-span-1', 2: 'col-span-2', 3: 'col-span-3', 4: 'col-span-4',
            5: 'col-span-5', 6: 'col-span-6', 7: 'col-span-7', 8: 'col-span-8',
            9: 'col-span-9', 10: 'col-span-10', 11: 'col-span-11', 12: 'col-span-12'
        };

        const rowClasses = {
            1: 'row-span-1', 2: 'row-span-2', 3: 'row-span-3', 4: 'row-span-4'
        };

        return `${colClasses[cols as keyof typeof colClasses]} ${rowClasses[rows as keyof typeof rowClasses]}`;
    }, []);

    return (
        <div className="min-h-screen bg-gray-50" role="main" aria-label="صفحه اصلی">
            {/* Header with improved accessibility */}
            <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6" role="banner">
                <div className="flex items-center gap-4">
                    <h1 className="text-xl font-semibold text-gray-900" id="page-title">خانه</h1>
                    <button
                        onClick={() => setLayout(prev => ({ ...prev, compactMode: !prev.compactMode }))}
                        className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        title={layout.compactMode ? 'حالت راحت' : 'حالت فشرده'}
                        aria-label={layout.compactMode ? 'تغییر به حالت راحت' : 'تغییر به حالت فشرده'}
                    >
                        {layout.compactMode ? <Maximize2 size={16} /> : <Minimize2 size={16} />}
                    </button>
                </div>
                
                <div className="flex items-center gap-3">
                    {/* Search Input */}
                    <div className="relative">
                        <input
                            ref={searchInputRef}
                            type="text"
                            placeholder="جستجو در پروژه..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-64 px-4 py-2 pr-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            aria-label="جستجو در پروژه"
                        />
                        <Search size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                        <kbd className="absolute right-3 top-1/2 transform -translate-y-1/2 text-xs text-gray-400 bg-gray-100 px-1 rounded">/</kbd>
                    </div>

                    {/* Keyboard Shortcuts Button */}
                    <button
                        onClick={() => setShowKeyboardShortcuts(true)}
                        className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        title="کلیدهای میانبر"
                        aria-label="نمایش کلیدهای میانبر"
                    >
                        <Keyboard size={16} />
                    </button>
                    
                    <button
                        onClick={() => setShowManageCards(true)}
                        className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        aria-label="مدیریت کارت‌ها"
                    >
                        <Grid3X3 size={16} />
                        مدیریت کارت‌ها
                    </button>
                </div>
            </header>

            {/* Main Content with loading state */}
            <main className={getGridClasses()} role="main" aria-labelledby="page-title">
                {isLoading ? (
                    // Skeleton loading
                    Array.from({ length: 6 }).map((_, index) => (
                        <div key={index} className="col-span-4 row-span-2">
                            <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm animate-pulse">
                                <div className="h-4 bg-gray-200 rounded mb-4"></div>
                                <div className="space-y-3">
                                    <div className="h-3 bg-gray-200 rounded"></div>
                                    <div className="h-3 bg-gray-200 rounded w-3/4"></div>
                                    <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    layout.cards.map(card => (
                        <div
                            key={card.id}
                            className={`${getCardClasses(card.cols, card.rows)} relative group`}
                            draggable
                            onDragStart={() => setDraggedCard(card.id)}
                            onDragEnd={() => setDraggedCard(null)}
                            role="region"
                            aria-label={card.title}
                        >
                            {/* Drag Handle */}
                            <div 
                                className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity cursor-move z-10 p-1 rounded hover:bg-gray-100"
                                role="button"
                                tabIndex={0}
                                aria-label="جابه‌جایی کارت"
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter' || e.key === ' ') {
                                        e.preventDefault();
                                        // Trigger drag
                                    }
                                }}
                            >
                                <GripVertical size={16} className="text-gray-400" />
                            </div>

                            {/* Resize Handle */}
                            <div 
                                className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity cursor-se-resize z-10"
                                role="button"
                                tabIndex={0}
                                aria-label="تغییر اندازه کارت"
                            >
                                <div className="w-4 h-4 border-r-2 border-b-2 border-gray-400 rounded-br"></div>
                            </div>

                            {/* Card Content */}
                            <div className="h-full">
                                {renderCard(card.id)}
                            </div>
                        </div>
                    ))
                )}
            </main>

            {/* Keyboard Shortcuts Modal */}
            {showKeyboardShortcuts && (
                <div 
                    className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
                    role="dialog"
                    aria-labelledby="keyboard-shortcuts-title"
                    aria-modal="true"
                >
                    <div 
                        ref={commandPaletteRef}
                        className="bg-white rounded-xl p-6 w-full max-w-md max-h-[80vh] overflow-y-auto"
                        role="document"
                    >
                        <div className="flex items-center justify-between mb-6">
                            <h2 id="keyboard-shortcuts-title" className="text-xl font-semibold text-gray-900">
                                کلیدهای میانبر
                            </h2>
                            <button
                                onClick={() => setShowKeyboardShortcuts(false)}
                                className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                aria-label="بستن"
                            >
                                <X size={20} />
                            </button>
                    </div>

                        <div className="space-y-3">
                            {keyboardShortcuts.map((shortcut, index) => (
                                <div key={index} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
                                    <span className="text-sm text-gray-700">{shortcut.description}</span>
                                    <kbd className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded font-mono">
                                        {shortcut.key}
                                    </kbd>
                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {/* Manage Cards Dialog with improved accessibility */}
            {showManageCards && (
                <div 
                    className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
                    role="dialog"
                    aria-labelledby="manage-cards-title"
                    aria-modal="true"
                >
                    <div className="bg-white rounded-xl p-6 w-full max-w-2xl max-h-[80vh] overflow-y-auto" role="document">
                        <div className="flex items-center justify-between mb-6">
                            <h2 id="manage-cards-title" className="text-xl font-semibold text-gray-900">
                                مدیریت کارت‌ها
                            </h2>
                            <button
                                onClick={() => setShowManageCards(false)}
                                className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                aria-label="بستن"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <div className="space-y-4" role="listbox" aria-label="لیست کارت‌ها">
                            {cards.map(card => (
                                <div key={card.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg" role="option">
                                    <div className="flex items-center gap-3">
                                        <input
                                            type="checkbox"
                                            checked={card.enabled}
                                            onChange={(e) => {
                                                setCards(prev => prev.map(c => 
                                                    c.id === card.id ? { ...c, enabled: e.target.checked } : c
                                                ));
                                                trackEvent({
                                                    event: 'card_toggled',
                                                    dimensions: {
                                                        card: card.id,
                                                        enabled: e.target.checked
                                                    }
                                                });
                                            }}
                                            className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                                            aria-label={`فعال کردن ${card.title}`}
                                        />
                                 <div>
                                            <h3 className="font-medium text-gray-900">{card.title}</h3>
                                            <p className="text-sm text-gray-500">{card.description}</p>
                                 </div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                                            {card.size}
                                        </span>
                                    </div>
                                </div>
                            ))}
                </div>

                        <div className="flex items-center justify-between mt-6 pt-6 border-t border-gray-200">
                            <div className="flex items-center gap-3">
                                <button
                                    onClick={() => {
                                        setLayout(DEFAULT_LAYOUT);
                                        trackEvent({
                                            event: 'layout_reset',
                                            dimensions: { source: 'manage_cards' }
                                        });
                                    }}
                                    className="flex items-center gap-2 px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                >
                                    <RotateCcw size={16} />
                                    بازنشانی چیدمان
                                </button>
                                <button
                                    onClick={() => {
                                        setCards(DEFAULT_CARDS);
                                        trackEvent({
                                            event: 'cards_restored',
                                            dimensions: { source: 'manage_cards' }
                                        });
                                    }}
                                    className="flex items-center gap-2 px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                >
                                    <Eye size={16} />
                                    بازگردانی پیش‌فرض
                                </button>
                            </div>
                            <button
                                onClick={() => setShowManageCards(false)}
                                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors focus:ring-2 focus:ring-blue-500 focus:outline-none"
                            >
                                بستن
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Live region for announcements */}
            <div 
                aria-live="polite" 
                aria-atomic="true" 
                className="sr-only"
                id="announcements"
            >
                {/* Screen reader announcements will be inserted here */}
            </div>
        </div>
    );
};
