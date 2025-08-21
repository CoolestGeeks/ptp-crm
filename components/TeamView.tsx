
import React, { useState } from 'react';
import { Users, CheckCircle, ListTodo, Edit, Shield, MoreVertical, X, Save, User, Mail, Calendar } from 'lucide-react';
import { mockUsers } from '../data/mockData';
import type { User, UserRole, Permission } from '../types';

interface UserCardProps {
  user: User;
  onUserClick: (user: User) => void;
  currentUserRole: UserRole;
}

const UserCard: React.FC<UserCardProps> = ({ user, onUserClick, currentUserRole }) => (
  <div 
    className="surface-1 p-6 rounded-xl border outline-variant text-center cursor-pointer hover:elevation-3 transition-all duration-300 elevation-2"
    onClick={() => onUserClick(user)}
  >
    <div className="relative">
        <img src={user.avatarUrl} alt={user.name} className="w-24 h-24 rounded-full mx-auto mb-4" />
      {!user.isActive && (
        <div className="absolute top-0 right-0 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
          <span className="text-white text-xs">غ</span>
        </div>
      )}
    </div>
    <h3 className="text-lg font-semibold text-on-surface">{user.name}</h3>
    <p className="text-sm text-on-surface-variant font-medium">{user.role}</p>
    <div className="mt-2">
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
        user.userRole === 'admin' ? 'bg-red-100 text-red-800' :
        user.userRole === 'manager' ? 'bg-blue-100 text-blue-800' :
        user.userRole === 'member' ? 'bg-green-100 text-green-800' :
        'bg-gray-100 text-gray-800'
      }`}>
        {user.userRole === 'admin' ? 'مدیر' :
         user.userRole === 'manager' ? 'سرپرست' :
         user.userRole === 'member' ? 'عضو' : 'مشاهده‌کننده'}
      </span>
    </div>
    <div className="mt-4 flex justify-center gap-6 text-on-surface-variant">
            <div className="text-center">
        <p className="text-xl font-bold text-on-surface">{user.tasksAssigned}</p>
        <p className="text-xs text-on-surface-variant flex items-center gap-1"><ListTodo size={14} /> واگذار شده</p>
            </div>
             <div className="text-center">
        <p className="text-xl font-bold text-on-surface">{user.tasksCompleted}</p>
        <p className="text-xs text-on-surface-variant flex items-center gap-1"><CheckCircle size={14} /> تکمیل شده</p>
            </div>
        </div>
    </div>
);

interface UserDetailsModalProps {
  user: User | null;
  isOpen: boolean;
  onClose: () => void;
  currentUserRole: UserRole;
  onUpdateUser: (updatedUser: User) => void;
}

const UserDetailsModal: React.FC<UserDetailsModalProps> = ({ 
  user, 
  isOpen, 
  onClose, 
  currentUserRole, 
  onUpdateUser 
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedUser, setEditedUser] = useState<User | null>(null);

  React.useEffect(() => {
    if (user) {
      setEditedUser({ ...user });
    }
  }, [user]);

  if (!isOpen || !user || !editedUser) return null;

  const canEdit = currentUserRole === 'admin' || currentUserRole === 'manager';
  const canManagePermissions = currentUserRole === 'admin';

  const handleSave = () => {
    if (editedUser) {
      onUpdateUser(editedUser);
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setEditedUser({ ...user });
    setIsEditing(false);
  };

  const togglePermission = (permission: Permission) => {
    if (!canManagePermissions) return;
    
    setEditedUser(prev => {
      if (!prev) return prev;
      const newPermissions = prev.permissions.includes(permission)
        ? prev.permissions.filter(p => p !== permission)
        : [...prev.permissions, permission];
      return { ...prev, permissions: newPermissions };
    });
  };

  const getRoleLabel = (role: UserRole) => {
    const roleLabels = {
      admin: 'مدیر سیستم',
      manager: 'سرپرست',
      member: 'عضو',
      viewer: 'مشاهده‌کننده'
    };
    return roleLabels[role];
  };

  const getPermissionLabel = (permission: Permission) => {
    const permissionLabels = {
      read: 'مشاهده',
      write: 'ویرایش',
      delete: 'حذف',
      manage_users: 'مدیریت کاربران',
      manage_projects: 'مدیریت پروژه‌ها'
    };
    return permissionLabels[permission];
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-slate-200">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-slate-800">جزئیات کاربر</h2>
            <div className="flex items-center gap-2">
              {canEdit && !isEditing && (
                <button
                  onClick={() => setIsEditing(true)}
                  className="p-2 text-slate-500 hover:bg-slate-100 rounded-lg transition"
                >
                  <Edit size={20} />
                </button>
              )}
              <button
                onClick={onClose}
                className="p-2 text-slate-500 hover:bg-slate-100 rounded-lg transition"
              >
                <X size={20} />
              </button>
            </div>
          </div>
        </div>

        <div className="p-6">
          <div className="flex items-center gap-6 mb-6">
            <img
              src={user.avatarUrl}
              alt={user.name}
              className="w-20 h-20 rounded-full"
            />
            <div>
              <h3 className="text-lg font-semibold text-slate-800">{user.name}</h3>
              <p className="text-slate-600">{user.role}</p>
              <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium mt-2 ${
                user.userRole === 'admin' ? 'bg-red-100 text-red-800' :
                user.userRole === 'manager' ? 'bg-blue-100 text-blue-800' :
                user.userRole === 'member' ? 'bg-green-100 text-green-800' :
                'bg-gray-100 text-gray-800'
              }`}>
                {getRoleLabel(user.userRole)}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Personal Info */}
            <div>
              <h4 className="font-semibold text-slate-800 mb-3 flex items-center gap-2">
                <User size={16} />
                اطلاعات شخصی
              </h4>
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-1">نام</label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={editedUser.name}
                      onChange={(e) => setEditedUser({ ...editedUser, name: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-brand-primary focus:border-transparent"
                    />
                  ) : (
                    <p className="text-slate-800">{user.name}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-1">ایمیل</label>
                  {isEditing ? (
                    <input
                      type="email"
                      value={editedUser.email}
                      onChange={(e) => setEditedUser({ ...editedUser, email: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-brand-primary focus:border-transparent"
                    />
                  ) : (
                    <p className="text-slate-800">{user.email}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-1">تاریخ عضویت</label>
                  <p className="text-slate-800">{user.joinDate}</p>
                </div>
              </div>
            </div>

            {/* Permissions */}
            <div>
              <h4 className="font-semibold text-slate-800 mb-3 flex items-center gap-2">
                <Shield size={16} />
                دسترسی‌ها
              </h4>
              <div className="space-y-2">
                {(['read', 'write', 'delete', 'manage_users', 'manage_projects'] as Permission[]).map((permission) => (
                  <div key={permission} className="flex items-center justify-between">
                    <span className="text-sm text-slate-700">{getPermissionLabel(permission)}</span>
                    {canManagePermissions && isEditing ? (
                      <button
                        onClick={() => togglePermission(permission)}
                        className={`w-6 h-6 rounded border-2 transition ${
                          editedUser.permissions.includes(permission)
                            ? 'bg-brand-primary border-brand-primary'
                            : 'border-slate-300'
                        }`}
                      >
                        {editedUser.permissions.includes(permission) && (
                          <div className="w-2 h-2 bg-white rounded-full mx-auto mt-1"></div>
                        )}
                      </button>
                    ) : (
                      <div className={`w-4 h-4 rounded-full ${
                        user.permissions.includes(permission) ? 'bg-green-500' : 'bg-slate-300'
                      }`}></div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          {isEditing && (
            <div className="flex items-center gap-3 mt-6 pt-6 border-t border-slate-200">
              <button
                onClick={handleSave}
                className="bg-brand-primary text-white px-6 py-2 rounded-lg hover:bg-brand-primary/90 transition flex items-center gap-2"
              >
                <Save size={16} />
                ذخیره تغییرات
              </button>
              <button
                onClick={handleCancel}
                className="bg-slate-100 text-slate-700 px-6 py-2 rounded-lg hover:bg-slate-200 transition flex items-center gap-2"
              >
                <X size={16} />
                انصراف
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

interface TeamViewProps {
  currentUserRole: UserRole;
}

export const TeamView: React.FC<TeamViewProps> = ({ currentUserRole }) => {
  const [users, setUsers] = useState(mockUsers);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleUserClick = (user: User) => {
    setSelectedUser(user);
    setIsModalOpen(true);
  };

  const handleUpdateUser = (updatedUser: User) => {
    setUsers(users.map(user => user.id === updatedUser.id ? updatedUser : user));
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedUser(null);
  };

  return (
  <div>
    <div className="flex items-center gap-2 mb-4">
        <Users size={28} />
        <h1 className="text-2xl font-bold text-on-surface">اعضای تیم</h1>
        <span className="text-sm text-on-surface-variant">({users.length} عضو)</span>
    </div>
      
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {users.map(user => (
          <UserCard 
            key={user.id} 
            user={user} 
            onUserClick={handleUserClick}
            currentUserRole={currentUserRole}
          />
        ))}
      </div>

      <UserDetailsModal
        user={selectedUser}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        currentUserRole={currentUserRole}
        onUpdateUser={handleUpdateUser}
      />
  </div>
);
};
