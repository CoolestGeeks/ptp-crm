import React, { useState, useEffect } from 'react';
import type { Task, Status, Priority, User } from '../types';
import { X, Calendar, User as UserIcon, Tag, Type, ChevronsUp } from 'lucide-react';
import { StatusPill } from './StatusPill';
import { PriorityPill } from './PriorityPill';
import { mockUsers } from '../data/mockData';

interface TaskDetailsPanelProps {
  task: Task;
  onClose: () => void;
  onUpdateTask: (task: Task) => void;
  isClosing: boolean;
}

export const TaskDetailsPanel: React.FC<TaskDetailsPanelProps> = ({ task, onClose, onUpdateTask, isClosing }) => {
    const [editableTask, setEditableTask] = useState<Task>(task);
    
    useEffect(() => {
        setEditableTask(task);
    }, [task]);
    
    const handleFieldChange = <K extends keyof Task,>(field: K, value: Task[K]) => {
        const updatedTask = { ...editableTask, [field]: value };
        setEditableTask(updatedTask);
        onUpdateTask(updatedTask);
    };

    return (
        <div className={`fixed inset-0 bg-black/50 flex items-center justify-center z-50 ${isClosing ? 'animate-fade-out' : 'animate-fade-in'}`}>
            <div className="surface-1 rounded-xl elevation-4 w-full max-w-md mx-4 max-h-[90vh] overflow-hidden">
                <header className="p-4 border-b outline-variant flex items-center justify-between flex-shrink-0">
                    <h2 className="text-lg font-semibold text-on-surface">جزئیات وظیفه</h2>
                    <button onClick={onClose} className="p-2 rounded-full text-on-surface-variant hover:surface-2">
                        <X size={20} />
                    </button>
                </header>
                <main className="p-6 flex-1 overflow-y-auto">
                <input
                    type="text"
                    value={editableTask.title}
                    onChange={(e) => handleFieldChange('title', e.target.value)}
                    className="text-2xl font-bold w-full border-none focus:ring-0 p-0 m-0 mb-4 text-on-surface bg-transparent"
                />

                <div className="space-y-6">
                    <div className="flex items-center gap-4">
                        <UserIcon size={18} className="text-on-surface-variant" />
                        <span className="w-24 font-medium text-on-surface-variant">مسئول</span>
                        <select
                            value={editableTask.assignees[0]?.id || ''}
                            onChange={e => {
                                const user = mockUsers.find(u => u.id === e.target.value);
                                handleFieldChange('assignees', user ? [user] : []);
                            }}
                            className="surface-2 border outline-variant rounded-md text-sm p-2 text-on-surface"
                        >
                            <option value="">هیچکس</option>
                            {mockUsers.map(u => <option key={u.id} value={u.id}>{u.name}</option>)}
                        </select>
                    </div>
                    
                    <div className="flex items-center gap-4">
                        <Tag size={18} className="text-on-surface-variant" />
                        <span className="w-24 font-medium text-on-surface-variant">وضعیت</span>
                        <select
                            value={editableTask.status}
                            onChange={e => handleFieldChange('status', e.target.value as Status)}
                            className="surface-2 border outline-variant rounded-md text-sm p-2 text-on-surface"
                        >
                            <option value="Backlog">بک‌لاگ</option>
                            <option value="Todo">برای انجام</option>
                            <option value="In Progress">در حال انجام</option>
                            <option value="Done">انجام‌شده</option>
                        </select>
                    </div>
                    
                    <div className="flex items-center gap-4">
                        <ChevronsUp size={18} className="text-on-surface-variant" />
                        <span className="w-24 font-medium text-on-surface-variant">اولویت</span>
                        <select
                            value={editableTask.priority}
                            onChange={e => handleFieldChange('priority', e.target.value as Priority)}
                            className="surface-2 border outline-variant rounded-md text-sm p-2 text-on-surface"
                        >
                            <option value="Low">پایین</option>
                            <option value="Medium">متوسط</option>
                            <option value="High">بالا</option>
                            <option value="Urgent">فوری</option>
                        </select>
                    </div>

                    <div className="flex items-center gap-4">
                        <Calendar size={18} className="text-on-surface-variant" />
                        <span className="w-24 font-medium text-on-surface-variant">ددلاین</span>
                        <input
                            type="date"
                            value={editableTask.dueDate || ''}
                            onChange={e => handleFieldChange('dueDate', e.target.value)}
                            className="surface-2 border outline-variant rounded-md text-sm p-2 text-on-surface"
                        />
                    </div>
                    
                    <div className="flex items-start gap-4">
                        <Type size={18} className="text-on-surface-variant mt-1" />
                        <span className="w-24 font-medium text-on-surface-variant flex-shrink-0 mt-1">توضیحات</span>
                         <textarea
                            value={editableTask.description || ''}
                            onChange={(e) => handleFieldChange('description', e.target.value)}
                            placeholder="توضیحاتی برای این وظیفه اضافه کنید..."
                            className="w-full h-24 surface-2 border outline-variant rounded-md text-sm p-2 text-on-surface focus:ring-2 focus:ring-primary focus:outline-none"
                            rows={4}
                        />
                    </div>
                </div>
            </main>
        </div>
    </div>
  );
};