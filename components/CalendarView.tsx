
import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { Task } from '../types';

interface CalendarViewProps {
    tasks: Task[];
}

const CalendarHeader: React.FC = () => (
    <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
            <button className="p-2 rounded-md hover:surface-2 text-on-surface"><ChevronRight size={20} /></button>
            <h2 className="text-xl font-semibold text-on-surface">جولای ۲۰۲۴</h2>
            <button className="p-2 rounded-md hover:surface-2 text-on-surface"><ChevronLeft size={20} /></button>
        </div>
        <button className="surface-2 border outline-variant text-on-surface px-4 py-2 rounded-lg hover:surface-3 text-sm font-medium">امروز</button>
    </div>
);

const statusColors: Record<string, string> = {
    'Done': 'bg-green-500/20 text-green-400 border border-green-500/30',
    'In Progress': 'bg-blue-500/20 text-blue-400 border border-blue-500/30',
    'Todo': 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30',
    'Backlog': 'bg-slate-500/20 text-slate-400 border border-slate-500/30',
};

const CalendarGrid: React.FC<CalendarViewProps> = ({ tasks }) => {
    const days = ['شنبه', 'یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنج‌شنبه', 'جمعه'];
    // Static for July 2024
    const year = 2024;
    const month = 6; // 0-indexed for July
    const emptyDays = 2; 
    const monthDays = 31;
    const cells = Array(emptyDays + monthDays).fill(null).map((_, i) => i >= emptyDays ? i - emptyDays + 1 : null);

    const tasksByDay = tasks.reduce((acc, task) => {
        if (task.dueDate) {
            const date = new Date(task.dueDate);
            if (date.getFullYear() === year && date.getMonth() === month) {
                const day = date.getDate();
                if (!acc[day]) acc[day] = [];
                acc[day].push(task);
            }
        }
        return acc;
    }, {} as Record<number, Task[]>);

    return (
        <div className="grid grid-cols-7 gap-px surface-3 border outline-variant rounded-lg overflow-hidden">
            {days.map(day => (
                <div key={day} className="text-center font-medium text-sm py-2 surface-2 text-on-surface">{day}</div>
            ))}
            {cells.map((day, i) => (
                <div key={i} className="h-28 surface-1 p-2 text-sm text-on-surface overflow-auto relative">
                    <span className="font-medium absolute top-2 right-2">{day}</span>
                    <div className="mt-6 space-y-1">
                        {day && tasksByDay[day]?.map(task => (
                            <div key={task.id} className={`text-xs p-1 ${statusColors[task.status]} rounded truncate cursor-pointer hover:opacity-80 transition-opacity`} title={task.title}>
                                {task.title}
                            </div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
};

export const CalendarView: React.FC<CalendarViewProps> = ({ tasks }) => (
  <div className="surface-1 p-6 rounded-xl border outline-variant elevation-2">
    <CalendarHeader />
    <CalendarGrid tasks={tasks} />
  </div>
);