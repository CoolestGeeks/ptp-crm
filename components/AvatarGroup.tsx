
import React from 'react';
import type { User } from '../types';

interface AvatarGroupProps {
  users: User[];
}

export const AvatarGroup: React.FC<AvatarGroupProps> = ({ users }) => {
    if (users.length === 0) {
        return <div className="w-7 h-7 rounded-full bg-slate-200 border-2 border-white flex items-center justify-center text-xs text-slate-500">?</div>
    }
  return (
    <div className="flex -space-x-2 rtl:space-x-reverse">
      {users.slice(0, 3).map(user => (
        <img
          key={user.id}
          className="w-7 h-7 rounded-full border-2 border-white"
          src={user.avatarUrl}
          alt={user.name}
          title={user.name}
        />
      ))}
      {users.length > 3 && (
        <div className="w-7 h-7 rounded-full bg-slate-200 border-2 border-white flex items-center justify-center text-xs text-slate-500">
          +{users.length - 3}
        </div>
      )}
    </div>
  );
};
