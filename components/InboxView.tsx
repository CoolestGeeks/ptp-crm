
import React, { useState } from 'react';
import { AtSign, UserCheck, MessageSquare, CheckCircle, Clock } from 'lucide-react';

const notifications = [
    { id: 1, type: 'mention', user: 'علی احمدی', task: 'توسعه API برای احراز هویت', time: '۲ ساعت پیش', read: false, icon: <AtSign size={20} className="text-blue-500" />, priority: 'high' },
    { id: 2, type: 'assignment', user: 'سارا رضایی', task: 'طراحی وایرفریم‌های صفحه اصلی', time: '۸ ساعت پیش', read: false, icon: <UserCheck size={20} className="text-green-500" />, priority: 'medium' },
    { id: 3, type: 'comment', user: 'رضا قاسمی', task: 'تست واکنش‌گرایی وب‌سایت', time: '۱ روز پیش', read: true, icon: <MessageSquare size={20} className="text-purple-500" />, priority: 'low' },
    { id: 4, type: 'completed', user: 'سارا رضایی', task: 'طراحی لوگو و هویت بصری', time: '۲ روز پیش', read: true, icon: <CheckCircle size={20} className="text-green-500" />, priority: 'medium' },
    { id: 5, type: 'deadline', user: 'سیستم', task: 'ددلاین نزدیک: راه‌اندازی پایگاه داده', time: '۳ ساعت پیش', read: false, icon: <Clock size={20} className="text-orange-500" />, priority: 'high' },
    { id: 6, type: 'system', user: 'سیستم', task: 'تکمیل وظیفه: طراحی لوگو', time: '۱ ساعت پیش', read: false, icon: <CheckCircle size={20} className="text-green-500" />, priority: 'medium' },
];

type FilterType = 'all' | 'mention' | 'assignment';

const NotificationItem: React.FC<(typeof notifications)[0]> = ({ user, task, time, read, icon }) => (
    <div className={`flex items-start gap-4 p-4 border-b outline-variant ${!read ? 'surface-2' : 'surface-1'}`}>
        <div className="flex-shrink-0 mt-1">{icon}</div>
        <div className="flex-1">
            <p className="text-sm text-on-surface">
                <span className="font-semibold">{user}</span> به شما در وظیفه «{task}» اشاره کرد.
            </p>
            <p className="text-xs text-on-surface-variant mt-1">{time}</p>
        </div>
        {!read && <div className="w-2 h-2 primary rounded-full self-center"></div>}
    </div>
);

export const InboxView: React.FC = () => {
    const [filter, setFilter] = useState<FilterType>('all');

    const filteredNotifications = notifications.filter(n => {
        if (filter === 'all') return true;
        if (filter === 'mention') return n.type === 'mention' || n.type === 'comment';
        if (filter === 'assignment') return n.type === 'assignment';
        if (filter === 'deadline') return n.type === 'deadline';
        if (filter === 'system') return n.type === 'system' || n.type === 'completed';
        return true;
    });

    return (
        <div className="surface-1 rounded-xl border outline-variant overflow-hidden h-full flex flex-col elevation-2">
            <div className="p-4 border-b outline-variant">
                <h1 className="text-xl font-bold text-on-surface">اینباکس</h1>
                <div className="flex items-center gap-2 mt-2">
                    <button onClick={() => setFilter('all')} className={`px-3 py-1 text-sm rounded-full ${filter === 'all' ? 'primary text-on-primary' : 'surface-2 text-on-surface-variant'}`}>همه</button>
                    <button onClick={() => setFilter('mention')} className={`px-3 py-1 text-sm rounded-full ${filter === 'mention' ? 'primary text-on-primary' : 'surface-2 text-on-surface-variant'}`}>اشاره‌ها</button>
                    <button onClick={() => setFilter('assignment')} className={`px-3 py-1 text-sm rounded-full ${filter === 'assignment' ? 'primary text-on-primary' : 'surface-2 text-on-surface-variant'}`}>واگذاری‌ها</button>
                    <button onClick={() => setFilter('deadline')} className={`px-3 py-1 text-sm rounded-full ${filter === 'deadline' ? 'primary text-on-primary' : 'surface-2 text-on-surface-variant'}`}>ددلاین‌ها</button>
                    <button onClick={() => setFilter('system')} className={`px-3 py-1 text-sm rounded-full ${filter === 'system' ? 'primary text-on-primary' : 'surface-2 text-on-surface-variant'}`}>سیستم</button>
                </div>
            </div>
            <div className="flex-1 overflow-y-auto">
                {filteredNotifications.map(n => <NotificationItem key={n.id} {...n} />)}
            </div>
        </div>
    );
};