
import React from 'react';
import type { Status } from '../types';

interface StatusPillProps {
  status: Status;
}

const statusConfig = {
  'Backlog': { text: 'بک‌لاگ', color: 'bg-status-backlog/20 text-status-backlog' },
  'Todo': { text: 'برای انجام', color: 'bg-status-todo/20 text-status-todo' },
  'In Progress': { text: 'در حال انجام', color: 'bg-status-inprogress/20 text-status-inprogress' },
  'Done': { text: 'انجام‌شده', color: 'bg-status-done/20 text-status-done' },
};

export const StatusPill: React.FC<StatusPillProps> = ({ status }) => {
  const config = statusConfig[status];
  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${config.color}`}>
      {config.text}
    </span>
  );
};
