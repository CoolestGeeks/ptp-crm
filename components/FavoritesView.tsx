
import React from 'react';
import { Star } from 'lucide-react';
import type { Task } from '../types';
import { StatusPill } from './StatusPill';
import { AvatarGroup } from './AvatarGroup';

interface FavoritesViewProps {
    tasks: Task[];
}

export const FavoritesView: React.FC<FavoritesViewProps> = ({ tasks }) => {
    const favoriteTasks = tasks.filter(task => task.priority === 'High' || task.priority === 'Urgent');

    return (
        <div>
            <div className="flex items-center gap-2 mb-4">
                <Star size={28} className="text-yellow-400" />
                <h1 className="text-2xl font-bold text-on-surface">موردعلاقه‌ها</h1>
            </div>
            {favoriteTasks.length > 0 ? (
                 <div className="surface-1 rounded-xl border outline-variant overflow-hidden elevation-2">
                    <table className="w-full text-sm text-right text-on-surface-variant">
                        <thead className="text-xs text-on-surface uppercase surface-2">
                            <tr>
                                <th scope="col" className="px-4 py-3">وظیفه</th>
                                <th scope="col" className="px-4 py-3">وضعیت</th>
                                <th scope="col" className="px-4 py-3">پروژه</th>
                                <th scope="col" className="px-4 py-3">مسئول</th>
                            </tr>
                        </thead>
                        <tbody>
                            {favoriteTasks.map(task => (
                                <tr key={task.id} className="surface-1 border-b outline-variant hover:surface-2 cursor-pointer">
                                    <td className="px-4 py-3 font-medium text-on-surface">{task.title}</td>
                                    <td className="px-4 py-3"><StatusPill status={task.status} /></td>
                                    <td className="px-4 py-3">پروژه بازاریابی ققنوس</td>
                                    <td className="px-4 py-3"><AvatarGroup users={task.assignees} /></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center h-full text-on-surface-variant surface-1 rounded-xl border outline-variant py-20 elevation-2">
                    <Star size={64} className="mb-4" />
                    <h1 className="text-2xl font-bold text-on-surface">موردعلاقه‌ها</h1>
                    <p>هنوز موردی را به علاقه‌مندی‌ها اضافه نکرده‌اید.</p>
                </div>
            )}
        </div>
    );
};