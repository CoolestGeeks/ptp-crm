import React, { useState } from 'react';
import { Settings, Moon, Sun, Bell, Eye, Palette, Globe, Shield, User, X, Save } from 'lucide-react';
import type { AuthUser } from '../types';
import { useNotifications } from './NotificationSystem';

interface SettingsViewProps {
  currentUser: AuthUser;
  onBack: () => void;
  onUpdateSettings: (settings: any) => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({ 
  currentUser, 
  onBack, 
  onUpdateSettings 
}) => {
  const { showSuccess, showConfirmation } = useNotifications();
  const [settings, setSettings] = useState({
    darkMode: false,
    notifications: {
      email: true,
      push: true,
      taskUpdates: true,
      mentions: true
    },
    display: {
      compactMode: false,
      showAvatars: true,
      showTimestamps: true
    },
    privacy: {
      showOnlineStatus: true,
      allowMentions: true,
      showActivity: true
    },
    language: 'fa',
    timezone: 'Asia/Tehran'
  });

  const [activeTab, setActiveTab] = useState('general');

  const handleSettingChange = (category: string, key: string, value: any) => {
    setSettings(prev => ({
      ...prev,
      [category]: {
        ...prev[category as keyof typeof prev],
        [key]: value
      }
    }));
  };

  const handleSave = () => {
    showConfirmation(
      'ذخیره تنظیمات',
      'آیا از ذخیره تغییرات اطمینان دارید؟',
      () => {
        onUpdateSettings(settings);
        showSuccess('تنظیمات با موفقیت ذخیره شد!');
      }
    );
  };

  const tabs = [
    { id: 'general', label: 'عمومی', icon: Settings },
    { id: 'notifications', label: 'اعلان‌ها', icon: Bell },
    { id: 'display', label: 'نمایش', icon: Eye },
    { id: 'privacy', label: 'حریم خصوصی', icon: Shield }
  ];

  const renderGeneralSettings = () => (
    <div className="space-y-6">
      <div className="surface-1 p-6 rounded-xl border outline-variant elevation-2">
        <h3 className="text-lg font-semibold text-on-surface mb-4 flex items-center gap-2">
          <div className="p-2 primary-container rounded-xl">
            <Palette size={20} className="text-primary" />
          </div>
          ظاهر
        </h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 surface-2 rounded-xl">
            <div>
              <p className="font-medium text-on-surface">حالت تاریک</p>
              <p className="text-sm text-on-surface-variant">استفاده از تم تاریک برای کاهش خستگی چشم</p>
            </div>
            <button
              onClick={() => handleSettingChange('darkMode', '', !settings.darkMode)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                settings.darkMode ? 'primary' : 'surface-3'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  settings.darkMode ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
              {settings.darkMode ? <Sun size={12} className="absolute left-1 text-on-primary" /> : <Moon size={12} className="absolute right-1 text-on-surface-variant" />}
            </button>
          </div>

          <div className="flex items-center justify-between p-4 surface-2 rounded-xl">
            <div>
              <p className="font-medium text-on-surface">حالت فشرده</p>
              <p className="text-sm text-on-surface-variant">نمایش محتوا در فضای کمتر</p>
            </div>
            <button
              onClick={() => handleSettingChange('display', 'compactMode', !settings.display.compactMode)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                settings.display.compactMode ? 'primary' : 'surface-3'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  settings.display.compactMode ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      <div className="surface-1 p-6 rounded-xl border outline-variant elevation-2">
        <h3 className="text-lg font-semibold text-on-surface mb-4 flex items-center gap-2">
          <div className="p-2 primary-container rounded-xl">
            <Globe size={20} className="text-primary" />
          </div>
          منطقه زمانی
        </h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-on-surface mb-2">منطقه زمانی</label>
            <select
              value={settings.timezone}
              onChange={(e) => handleSettingChange('timezone', '', e.target.value)}
              className="w-full px-4 py-3 surface-2 border outline-variant rounded-xl focus:ring-2 focus:ring-primary focus:outline-none text-on-surface"
            >
              <option value="Asia/Tehran">تهران (UTC+3:30)</option>
              <option value="Asia/Dubai">دبی (UTC+4)</option>
              <option value="Europe/London">لندن (UTC+0)</option>
              <option value="America/New_York">نیویورک (UTC-5)</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );

  const renderNotificationSettings = () => (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-lg border border-slate-200 dark:border-slate-700">
      <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-200 mb-4 flex items-center gap-2">
        <Bell size={20} />
        تنظیمات اعلان‌ها
      </h3>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium text-slate-700 dark:text-slate-300">اعلان‌های ایمیل</p>
            <p className="text-sm text-slate-500 dark:text-slate-400">دریافت اعلان‌ها از طریق ایمیل</p>
          </div>
          <button
            onClick={() => handleSettingChange('notifications', 'email', !settings.notifications.email)}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
              settings.notifications.email ? 'bg-brand-primary' : 'bg-slate-300'
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                settings.notifications.email ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium text-slate-700 dark:text-slate-300">اعلان‌های مرورگر</p>
            <p className="text-sm text-slate-500 dark:text-slate-400">نمایش اعلان‌ها در مرورگر</p>
          </div>
          <button
            onClick={() => handleSettingChange('notifications', 'push', !settings.notifications.push)}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
              settings.notifications.push ? 'bg-brand-primary' : 'bg-slate-300'
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                settings.notifications.push ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium text-slate-700 dark:text-slate-300">به‌روزرسانی وظایف</p>
            <p className="text-sm text-slate-500 dark:text-slate-400">اعلان تغییرات در وظایف</p>
          </div>
          <button
            onClick={() => handleSettingChange('notifications', 'taskUpdates', !settings.notifications.taskUpdates)}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
              settings.notifications.taskUpdates ? 'bg-brand-primary' : 'bg-slate-300'
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                settings.notifications.taskUpdates ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium text-slate-700 dark:text-slate-300">منشن‌ها</p>
            <p className="text-sm text-slate-500 dark:text-slate-400">اعلان زمانی که کسی شما را منشن می‌کند</p>
          </div>
          <button
            onClick={() => handleSettingChange('notifications', 'mentions', !settings.notifications.mentions)}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
              settings.notifications.mentions ? 'bg-brand-primary' : 'bg-slate-300'
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                settings.notifications.mentions ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>
      </div>
    </div>
  );

  const renderDisplaySettings = () => (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-lg border border-slate-200 dark:border-slate-700">
      <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-200 mb-4 flex items-center gap-2">
        <Eye size={20} />
        تنظیمات نمایش
      </h3>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium text-slate-700 dark:text-slate-300">نمایش آواتارها</p>
            <p className="text-sm text-slate-500 dark:text-slate-400">نمایش تصاویر پروفایل کاربران</p>
          </div>
          <button
            onClick={() => handleSettingChange('display', 'showAvatars', !settings.display.showAvatars)}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
              settings.display.showAvatars ? 'bg-brand-primary' : 'bg-slate-300'
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                settings.display.showAvatars ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium text-slate-700 dark:text-slate-300">نمایش زمان‌ها</p>
            <p className="text-sm text-slate-500 dark:text-slate-400">نمایش زمان ایجاد و ویرایش</p>
          </div>
          <button
            onClick={() => handleSettingChange('display', 'showTimestamps', !settings.display.showTimestamps)}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
              settings.display.showTimestamps ? 'bg-brand-primary' : 'bg-slate-300'
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                settings.display.showTimestamps ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>
      </div>
    </div>
  );

  const renderPrivacySettings = () => (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-lg border border-slate-200 dark:border-slate-700">
      <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-200 mb-4 flex items-center gap-2">
        <Shield size={20} />
        حریم خصوصی
      </h3>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium text-slate-700 dark:text-slate-300">وضعیت آنلاین</p>
            <p className="text-sm text-slate-500 dark:text-slate-400">نمایش وضعیت آنلاین شما به دیگران</p>
          </div>
          <button
            onClick={() => handleSettingChange('privacy', 'showOnlineStatus', !settings.privacy.showOnlineStatus)}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
              settings.privacy.showOnlineStatus ? 'bg-brand-primary' : 'bg-slate-300'
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                settings.privacy.showOnlineStatus ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium text-slate-700 dark:text-slate-300">اجازه منشن</p>
            <p className="text-sm text-slate-500 dark:text-slate-400">اجازه منشن شدن توسط دیگران</p>
          </div>
          <button
            onClick={() => handleSettingChange('privacy', 'allowMentions', !settings.privacy.allowMentions)}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
              settings.privacy.allowMentions ? 'bg-brand-primary' : 'bg-slate-300'
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                settings.privacy.allowMentions ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium text-slate-700 dark:text-slate-300">نمایش فعالیت</p>
            <p className="text-sm text-slate-500 dark:text-slate-400">نمایش فعالیت‌های شما در فید</p>
          </div>
          <button
            onClick={() => handleSettingChange('privacy', 'showActivity', !settings.privacy.showActivity)}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
              settings.privacy.showActivity ? 'bg-brand-primary' : 'bg-slate-300'
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                settings.privacy.showActivity ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'general':
        return renderGeneralSettings();
      case 'notifications':
        return renderNotificationSettings();
      case 'display':
        return renderDisplaySettings();
      case 'privacy':
        return renderPrivacySettings();
      default:
        return renderGeneralSettings();
    }
  };

  return (
    <div className="h-full flex">
      {/* Right Sidebar */}
      <div className="w-80 surface-1 border-l outline-variant p-6">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl font-bold text-on-surface">تنظیمات</h1>
          <button
            onClick={onBack}
            className="p-2 text-on-surface-variant hover:surface-2 rounded-lg transition-colors"
          >
            <X size={20} />
          </button>
        </div>
        
        <nav className="space-y-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'primary-container text-on-primary-container elevation-1'
                    : 'text-on-surface-variant hover:surface-2'
                }`}
              >
                <Icon size={18} />
                {tab.label}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-on-surface">
            {tabs.find(tab => tab.id === activeTab)?.label}
          </h2>
          <button
            onClick={handleSave}
            className="primary text-on-primary px-6 py-3 rounded-xl hover:opacity-90 transition-all duration-300 elevation-2 hover:elevation-3 flex items-center gap-2"
          >
            <Save size={16} />
            ذخیره تنظیمات
          </button>
        </div>
        
        <div className="max-w-2xl">
          {renderContent()}
        </div>
      </div>
    </div>
  );
};
