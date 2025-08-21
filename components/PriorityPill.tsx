
import React from 'react';
import type { Priority } from '../types';
import { ChevronUp, ChevronsUp, ChevronDown, Equal } from 'lucide-react';

interface PriorityPillProps {
  priority: Priority;
}

const priorityConfig = {
  'Low': { text: 'پایین', color: 'text-priority-low', icon: <ChevronDown size={14} /> },
  'Medium': { text: 'متوسط', color: 'text-priority-medium', icon: <Equal size={14} /> },
  'High': { text: 'بالا', color: 'text-priority-high', icon: <ChevronUp size={14} /> },
  'Urgent': { text: 'فوری', color: 'text-priority-urgent', icon: <ChevronsUp size={14} /> },
};

export const PriorityPill: React.FC<PriorityPillProps> = ({ priority }) => {
  const config = priorityConfig[priority];
  return (
    <span className={`flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-medium bg-slate-100 ${config.color}`}>
        {config.icon}
        {config.text}
    </span>
  );
};
