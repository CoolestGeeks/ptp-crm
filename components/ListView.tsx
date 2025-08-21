import React from 'react';
import type { Task } from '../types';
import { StatusPill } from './StatusPill';
import { PriorityPill } from './PriorityPill';
import { AvatarGroup } from './AvatarGroup';
import { Calendar, MessageSquare } from 'lucide-react';


const TaskRow: React.FC<{ task: Task; onTaskSelect: (task: Task) => void; isSelected: boolean }> = ({ task, onTaskSelect, isSelected }) => (
    <tr onClick={() => onTaskSelect(task)} className={`bg-white border-b hover:bg-slate-50 cursor-pointer ${isSelected ? 'bg-brand-primary/10' : ''}`}>
        <td className="px-4 py-3 font-medium text-slate-800 whitespace-nowrap">{task.title}</td>
        <td className="px-4 py-3"><StatusPill status={task.status} /></td>
        <td className="px-4 py-3"><AvatarGroup users={task.assignees} /></td>
        <td className="px-4 py-3">
            {task.dueDate && (
                <div className="flex items-center gap-2 text-sm text-slate-500">
                    <Calendar size={14} />
                    <span>{new Date(task.dueDate).toLocaleDateString('fa-IR')}</span>
                </div>
            )}
        </td>
        <td className="px-4 py-3"><PriorityPill priority={task.priority} /></td>
        <td className="px-4 py-3">
             <div className="flex items-center gap-2 text-sm text-slate-500">
                <MessageSquare size={14} />
                <span>{Math.floor(Math.random() * 5)}</span>
            </div>
        </td>
    </tr>
);


interface ListViewProps {
  tasks: Task[];
  onTaskSelect: (task: Task) => void;
  selectedTask: Task | null;
}

export const ListView: React.FC<ListViewProps> = ({ tasks, onTaskSelect, selectedTask }) => {
  return (
    <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
        <table className="w-full text-sm text-right text-slate-500">
            <thead className="text-xs text-slate-700 uppercase bg-slate-100">
                <tr>
                    <th scope="col" className="px-4 py-3">وظیفه</th>
                    <th scope="col" className="px-4 py-3">وضعیت</th>
                    <th scope="col" className="px-4 py-3">مسئول</th>
                    <th scope="col" className="px-4 py-3">ددلاین</th>
                    <th scope="col" className="px-4 py-3">اولویت</th>
                    <th scope="col" className="px-4 py-3">نظرات</th>
                </tr>
            </thead>
            <tbody>
                {tasks.map(task => (
                    <TaskRow key={task.id} task={task} onTaskSelect={onTaskSelect} isSelected={selectedTask?.id === task.id} />
                ))}
            </tbody>
        </table>
    </div>
  );
};