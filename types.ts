
export type Status = 'Backlog' | 'Todo' | 'In Progress' | 'Done';
export type Priority = 'Low' | 'Medium' | 'High' | 'Urgent';
export type ViewType = 'list' | 'board' | 'gantt' | 'calendar';
export type Page = 'home' | 'inbox' | 'favorites' | 'calendar' | 'project' | 'dashboard' | 'team' | 'login' | 'profile' | 'settings';

export type UserRole = 'admin' | 'manager' | 'member' | 'viewer';
export type Permission = 'read' | 'write' | 'delete' | 'manage_users' | 'manage_projects';

export interface User {
  id: string;
  name: string;
  avatarUrl: string;
  role?: string;
  userRole: UserRole;
  email: string;
  permissions: Permission[];
  isActive: boolean;
  joinDate: string;
  tasksAssigned: number;
  tasksCompleted: number;
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  status: Status;
  priority: Priority;
  assignees: User[];
  dueDate?: string;
}

export interface BoardColumn {
  id: Status;
  title: string;
  tasks: Task[];
}

export type BoardColumns = Record<Status, BoardColumn>;

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  userRole: UserRole;
  permissions: Permission[];
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AppSettings {
  darkMode: boolean;
  notifications: {
    email: boolean;
    push: boolean;
    taskUpdates: boolean;
    mentions: boolean;
  };
  display: {
    compactMode: boolean;
    showAvatars: boolean;
    showTimestamps: boolean;
  };
  privacy: {
    showOnlineStatus: boolean;
    allowMentions: boolean;
    showActivity: boolean;
  };
  language: string;
  timezone: string;
}