import React, { useState } from 'react';
import { User, Mail, Calendar, Shield, Edit, Save, X, Camera } from 'lucide-react';
import type { AuthUser } from '../types';

interface ProfileViewProps {
  user: AuthUser;
  onUpdateProfile: (updatedUser: AuthUser) => void;
  onBack: () => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({ user, onUpdateProfile, onBack }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedUser, setEditedUser] = useState<AuthUser>(user);

  const handleSave = () => {
    onUpdateProfile(editedUser);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedUser(user);
    setIsEditing(false);
  };

  const getRoleLabel = (role: string) => {
    const roleLabels = {
      admin: 'مدیر سیستم',
      manager: 'مدیر',
      member: 'عضو',
      viewer: 'مشاهده‌کننده'
    };
    return roleLabels[role as keyof typeof roleLabels] || role;
  };

  const getRoleColor = (role: string) => {
    const roleColors = {
      admin: 'bg-red-100 text-red-800',
      manager: 'bg-blue-100 text-blue-800',
      member: 'bg-green-100 text-green-800',
      viewer: 'bg-gray-100 text-gray-800'
    };
    return roleColors[role as keyof typeof roleColors] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="flex items-center gap-4 mb-8">
        <button
          onClick={onBack}
          className="p-2 text-slate-500 hover:bg-slate-100 rounded-lg transition"
        >
          <X size={20} />
        </button>
        <h1 className="text-2xl font-bold text-slate-800">پروفایل کاربری</h1>
      </div>

      <div className="surface-1 rounded-xl border outline-variant overflow-hidden elevation-4">
        {/* Header */}
        <div className="bg-gradient-to-r from-primary to-secondary p-8 text-on-primary">
          <div className="flex items-center gap-6">
            <div className="relative">
              <img
                src={user.avatarUrl}
                alt={user.name}
                className="w-24 h-24 rounded-full border-4 border-white/20"
              />
              {isEditing && (
                <button className="absolute bottom-0 right-0 bg-white p-2 rounded-full shadow-lg">
                  <Camera size={16} className="text-slate-600" />
                </button>
              )}
            </div>
                          <div className="flex-1">
                <h2 className="text-2xl font-bold">{user.name}</h2>
                <p className="text-on-primary/80 mt-1">{user.email}</p>
                <div className="flex items-center gap-2 mt-3">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getRoleColor(user.userRole)}`}>
                    {getRoleLabel(user.userRole)}
                  </span>
                </div>
              </div>
            {!isEditing && (
              <button
                onClick={() => setIsEditing(true)}
                className="bg-on-primary/20 hover:bg-on-primary/30 p-3 rounded-lg transition"
              >
                <Edit size={20} />
              </button>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Personal Information */}
            <div>
              <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
                <User size={20} />
                اطلاعات شخصی
              </h3>
              <div className="space-y-4">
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
              </div>
            </div>

            {/* Permissions */}
            <div>
              <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
                <Shield size={20} />
                دسترسی‌ها
              </h3>
              <div className="space-y-2">
                {user.permissions.map((permission) => (
                  <div key={permission} className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm text-slate-700">
                      {permission === 'read' && 'مشاهده'}
                      {permission === 'write' && 'ویرایش'}
                      {permission === 'delete' && 'حذف'}
                      {permission === 'manage_users' && 'مدیریت کاربران'}
                      {permission === 'manage_projects' && 'مدیریت پروژه‌ها'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          {isEditing && (
            <div className="flex items-center gap-3 mt-8 pt-6 border-t border-slate-200">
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
