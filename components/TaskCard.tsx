import React from 'react';
import type { Task } from '../types';
import { StatusPill } from './StatusPill';
import { PriorityPill } from './PriorityPill';
import { AvatarGroup } from './AvatarGroup';
import { Calendar, MessageSquare, Paperclip, CheckSquare } from 'lucide-react';

interface TaskCardProps {
  task: Task;
  isSelected: boolean;
}

export const TaskCard: React.FC<TaskCardProps> = ({ task, isSelected }) => {
  return (
    <div className={`surface-1 rounded-xl elevation-2 border outline-variant p-4 space-y-3 cursor-grab active:cursor-grabbing hover:elevation-3 transition-all duration-300 ${isSelected ? 'ring-2 ring-primary' : ''}`}>
      <h4 className="font-semibold text-on-surface">{task.title}</h4>
      <div className="flex items-center gap-2 flex-wrap">
        <StatusPill status={task.status} />
        <PriorityPill priority={task.priority} />
      </div>
      <div className="flex justify-between items-center pt-2">
        <AvatarGroup users={task.assignees} />
        <div className="flex items-center gap-3 text-on-surface-variant">
            <div className="flex items-center gap-1 text-sm">
                <CheckSquare size={14} /> 2/5
            </div>
             <div className="flex items-center gap-1 text-sm">
                <Paperclip size={14} /> 3
            </div>
            {task.dueDate && (
                <div className="flex items-center gap-1 text-sm">
                    <Calendar size={14} /> 
                    <span>{new Date(task.dueDate).toLocaleDateString('fa-IR', { day: 'numeric', month: 'short' })}</span>
                </div>
            )}
        </div>
      </div>
    </div>
  );
};