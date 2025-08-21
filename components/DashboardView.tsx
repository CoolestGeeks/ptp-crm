
import React, { useMemo } from 'react';
import { BarChart2, PieChart, Activity, CheckCircle, TrendingUp, Users, Clock, Target, AlertCircle } from 'lucide-react';
import type { Task, Status } from '../types';

interface DashboardViewProps {
    tasks: Task[];
}

const PieChartWidget: React.FC<{ data: Record<Status, number> }> = ({ data }) => {
    const total = Object.values(data).reduce((sum, value) => sum + value, 0);
    if (total === 0) return (
      <div className="h-full flex items-center justify-center text-on-surface-variant">
        <div className="text-center">
          <PieChart size={48} className="mx-auto mb-2 opacity-50" />
          <p>داده‌ای برای نمایش وجود ندارد</p>
        </div>
      </div>
    );

    const colors = {
        'Backlog': '#F97316',
        'Todo': '#64748B',
        'In Progress': '#3B82F6',
        'Done': '#16A34A',
    };

    const statusLabels = {
        'Backlog': 'بک‌لاگ',
        'Todo': 'برای انجام',
        'In Progress': 'در حال انجام',
        'Done': 'انجام‌شده',
    };

    let cumulativePercent = 0;
    const gradients = (Object.keys(data) as Status[]).map(key => {
        const percent = (data[key] / total) * 100;
        const start = cumulativePercent;
        cumulativePercent += percent;
        const end = cumulativePercent;
        return `${colors[key]} ${start}% ${end}%`;
    }).join(', ');
    
    return (
        <div className="flex items-center gap-6 h-full">
            <div className="relative">
            <div className="w-40 h-40 rounded-full" style={{ background: `conic-gradient(${gradients})` }}></div>
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="surface-1 rounded-full w-20 h-20 flex items-center justify-center">
                        <span className="text-lg font-bold text-on-surface">{total}</span>
                    </div>
                </div>
            </div>
            <div className="space-y-3">
                {(Object.keys(data) as Status[]).map(key => (
                     <div key={key} className="flex items-center gap-3 text-sm">
                         <div className="w-4 h-4 rounded-full" style={{ backgroundColor: colors[key] }}></div>
                         <span className="font-medium text-on-surface min-w-20">{statusLabels[key]}</span>
                         <span className="text-on-surface-variant">({data[key]})</span>
                         <span className="text-on-surface-variant text-xs">
                           {Math.round((data[key] / total) * 100)}%
                         </span>
                     </div>
                ))}
            </div>
        </div>
    );
};

const BarChartWidget: React.FC = () => {
    const weeklyData = [
        { week: 'هفته ۱', completed: 8, total: 12 },
        { week: 'هفته ۲', completed: 12, total: 15 },
        { week: 'هفته ۳', completed: 6, total: 10 },
        { week: 'این هفته', completed: 15, total: 18 },
    ];

    const maxTotal = Math.max(...weeklyData.map(d => d.total));

    return (
        <div className="h-full">
            <div className="flex items-end gap-4 h-48 mb-4">
                {weeklyData.map((data, index) => (
                    <div key={index} className="flex-1 flex flex-col items-center gap-2">
                        <div className="w-full surface-3 rounded-t-md relative" style={{ height: `${(data.total / maxTotal) * 100}%` }}>
                            <div 
                                className="bg-gradient-to-t from-primary to-primary/80 rounded-t-md transition-all duration-500"
                                style={{ height: `${(data.completed / data.total) * 100}%` }}
                            ></div>
                            <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-xs font-medium text-on-surface">
                                {data.completed}/{data.total}
                            </div>
                        </div>
                        <span className="text-xs text-on-surface-variant">{data.week}</span>
                    </div>
                ))}
            </div>
            <div className="text-center">
                <p className="text-sm text-on-surface-variant">نرخ تکمیل: ۸۵٪</p>
            </div>
        </div>
    );
};

const StatCard: React.FC<{ icon: React.ReactNode; title: string; value: string; change?: string; changeType?: 'positive' | 'negative' }> = ({ 
    icon, 
    title, 
    value, 
    change, 
    changeType 
}) => (
    <div className="surface-1 p-6 rounded-xl border outline-variant elevation-2 hover:elevation-3 transition-all duration-300">
        <div className="flex items-center justify-between">
            <div>
                <p className="text-sm font-medium text-on-surface-variant">{title}</p>
                <p className="text-3xl font-bold text-on-surface mt-2">{value}</p>
                {change && (
                    <div className="flex items-center gap-2 mt-3">
                        <TrendingUp size={16} className={changeType === 'positive' ? 'text-green-500' : 'text-red-500'} />
                        <span className={`text-sm font-medium ${changeType === 'positive' ? 'text-green-600' : 'text-red-600'}`}>
                            {change}
                        </span>
                    </div>
                )}
            </div>
            <div className="p-4 primary-container rounded-xl">
                <div className="text-primary">
                    {icon}
        </div>
        </div>
        </div>
    </div>
);

export const DashboardView: React.FC<DashboardViewProps> = ({ tasks }) => {
    const tasksByStatus = useMemo(() => {
        return tasks.reduce((acc, task) => {
            acc[task.status] = (acc[task.status] || 0) + 1;
            return acc;
        }, {} as Record<Status, number>);
    }, [tasks]);

    const stats = useMemo(() => {
        const total = tasks.length;
        const completed = tasksByStatus['Done'] || 0;
        const inProgress = tasksByStatus['In Progress'] || 0;
        const overdue = tasks.filter(task => 
            task.dueDate && new Date(task.dueDate) < new Date()
        ).length;
        
        return {
            total,
            completed,
            inProgress,
            overdue,
            completionRate: total > 0 ? Math.round((completed / total) * 100) : 0
        };
    }, [tasks, tasksByStatus]);

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold text-on-surface">داشبورد اصلی</h1>
                <div className="flex items-center gap-3">
                    <div className="surface-2 px-4 py-2 rounded-xl border outline-variant">
                        <span className="text-on-surface-variant text-sm">آخرین به‌روزرسانی: </span>
                        <span className="text-on-surface text-sm font-medium">الان</span>
                    </div>
                </div>
            </div>
            
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard 
                    icon={<Target size={24} className="text-primary" />}
                    title="کل وظایف"
                    value={stats.total.toString()}
                    change="+۱۲٪"
                    changeType="positive"
                />
                <StatCard 
                    icon={<CheckCircle size={24} className="text-green-500" />}
                    title="تکمیل شده"
                    value={stats.completed.toString()}
                    change={`${stats.completionRate}٪`}
                    changeType="positive"
                />
                <StatCard 
                    icon={<Clock size={24} className="text-blue-500" />}
                    title="در حال انجام"
                    value={stats.inProgress.toString()}
                />
                <StatCard 
                    icon={<AlertCircle size={24} className="text-red-500" />}
                    title="تأخیر"
                    value={stats.overdue.toString()}
                    change={stats.overdue > 0 ? "+۲" : undefined}
                    changeType={stats.overdue > 0 ? "negative" : undefined}
                />
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="surface-1 p-8 rounded-xl border outline-variant elevation-2 lg:col-span-2">
                    <h2 className="font-semibold text-xl flex items-center gap-3 text-on-surface mb-6">
                        <div className="p-2 primary-container rounded-xl">
                            <BarChart2 size={20} className="text-primary" />
                        </div>
                        سرعت تیم (وظایف انجام شده)
                    </h2>
                    <div className="space-y-6">
                        <div className="grid grid-cols-4 gap-4">
                            <div className="surface-2 p-4 rounded-xl text-center elevation-1 hover:elevation-2 transition-all duration-300">
                                <div className="text-2xl font-bold text-on-surface">8/12</div>
                                <div className="text-sm text-on-surface-variant mt-1">هفته ۱</div>
                                <div className="w-full bg-surface-3 rounded-full h-1 mt-2">
                                    <div className="bg-gradient-to-r from-primary to-secondary h-1 rounded-full" style={{ width: '67%' }}></div>
                                </div>
                            </div>
                            <div className="surface-2 p-4 rounded-xl text-center elevation-1 hover:elevation-2 transition-all duration-300">
                                <div className="text-2xl font-bold text-on-surface">12/15</div>
                                <div className="text-sm text-on-surface-variant mt-1">هفته ۲</div>
                                <div className="w-full bg-surface-3 rounded-full h-1 mt-2">
                                    <div className="bg-gradient-to-r from-primary to-secondary h-1 rounded-full" style={{ width: '80%' }}></div>
                                </div>
                            </div>
                            <div className="surface-2 p-4 rounded-xl text-center elevation-1 hover:elevation-2 transition-all duration-300">
                                <div className="text-2xl font-bold text-on-surface">6/10</div>
                                <div className="text-sm text-on-surface-variant mt-1">هفته ۳</div>
                                <div className="w-full bg-surface-3 rounded-full h-1 mt-2">
                                    <div className="bg-gradient-to-r from-primary to-secondary h-1 rounded-full" style={{ width: '60%' }}></div>
                                </div>
                            </div>
                            <div className="surface-2 p-4 rounded-xl text-center elevation-1 hover:elevation-2 transition-all duration-300">
                                <div className="text-2xl font-bold text-on-surface">15/18</div>
                                <div className="text-sm text-on-surface-variant mt-1">این هفته</div>
                                <div className="w-full bg-surface-3 rounded-full h-1 mt-2">
                                    <div className="bg-gradient-to-r from-primary to-secondary h-1 rounded-full" style={{ width: '83%' }}></div>
                                </div>
                            </div>
                        </div>
                        <div className="text-center">
                            <div className="text-lg font-semibold text-on-surface">نرخ تکمیل: ۸۵٪</div>
                            <div className="w-full bg-surface-3 rounded-full h-3 mt-3">
                                <div className="bg-gradient-to-r from-primary to-secondary h-3 rounded-full transition-all duration-1000" style={{ width: '85%' }}></div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="surface-1 p-8 rounded-xl border outline-variant elevation-2">
                    <h2 className="font-semibold text-xl flex items-center gap-3 text-on-surface mb-6">
                        <div className="p-2 primary-container rounded-xl">
                            <PieChart size={20} className="text-primary" />
                        </div>
                        وظایف بر اساس وضعیت
                    </h2>
                    <div className="h-64">
                        <PieChartWidget data={tasksByStatus} />
                    </div>
                </div>
            </div>

            {/* Recent Activity */}
            <div className="surface-1 p-8 rounded-xl border outline-variant elevation-2">
                <h2 className="font-semibold text-xl flex items-center gap-3 text-on-surface mb-6">
                    <div className="p-2 primary-container rounded-xl">
                        <Activity size={20} className="text-primary" />
                    </div>
                    فعالیت اخیر
                </h2>
                <div className="space-y-4">
                    <div className="flex items-center gap-4 p-4 surface-2 hover:surface-3 rounded-xl transition-colors">
                        <img src="https://i.pravatar.cc/150?u=user-1" className="w-10 h-10 rounded-full ring-2 ring-outline-variant" />
                        <div className="flex-1">
                            <p className="text-sm text-on-surface">
                                <span className="font-semibold">سارا رضایی</span> وظیفه 
                                <span className="font-semibold text-primary">"طراحی لوگو"</span> را به 
                                <span className="text-green-600 font-semibold">انجام‌شده</span> تغییر داد.
                            </p>
                            <p className="text-xs text-on-surface-variant mt-1">۲ ساعت پیش</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-4 p-4 surface-2 hover:surface-3 rounded-xl transition-colors">
                        <img src="https://i.pravatar.cc/150?u=user-2" className="w-10 h-10 rounded-full ring-2 ring-outline-variant" />
                        <div className="flex-1">
                            <p className="text-sm text-on-surface">
                                <span className="font-semibold">علی احمدی</span> وظیفه 
                                <span className="font-semibold text-primary">"راه‌اندازی پایگاه داده"</span> را به 
                                <span className="text-blue-600 font-semibold">در حال انجام</span> تغییر داد.
                            </p>
                            <p className="text-xs text-on-surface-variant mt-1">۵ ساعت پیش</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-4 p-4 surface-2 hover:surface-3 rounded-xl transition-colors">
                        <img src="https://i.pravatar.cc/150?u=user-2" className="w-10 h-10 rounded-full ring-2 ring-outline-variant" />
                        <div className="flex-1">
                            <p className="text-sm text-on-surface">
                                <span className="font-semibold">مریم محمدی</span> وظیفه جدید 
                                <span className="font-semibold text-primary">"تحقیق کلمات کلیدی"</span> ایجاد کرد.
                            </p>
                            <p className="text-xs text-on-surface-variant mt-1">۱ روز پیش</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};