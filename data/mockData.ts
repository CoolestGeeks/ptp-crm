
import type { User, Task, AuthUser } from '../types';

export const mockUsers: User[] = [
  { 
    id: 'user-1', 
    name: 'سارا رضایی', 
    avatarUrl: 'https://i.pravatar.cc/150?u=user-1', 
    role: 'طراح UX/UI',
    userRole: 'manager',
    email: 'sara@example.com',
    permissions: ['read', 'write', 'manage_users'],
    isActive: true,
    joinDate: '2024-01-15',
    tasksAssigned: 8,
    tasksCompleted: 6
  },
  { 
    id: 'user-2', 
    name: 'علی احمدی', 
    avatarUrl: 'https://i.pravatar.cc/150?u=user-2', 
    role: 'توسعه‌دهنده بک‌اند',
    userRole: 'member',
    email: 'ali@example.com',
    permissions: ['read', 'write'],
    isActive: true,
    joinDate: '2024-02-01',
    tasksAssigned: 12,
    tasksCompleted: 10
  },
  { 
    id: 'user-3', 
    name: 'مریم محمدی', 
    avatarUrl: 'https://i.pravatar.cc/150?u=user-3', 
    role: 'مدیر بازاریابی',
    userRole: 'admin',
    email: 'maryam@example.com',
    permissions: ['read', 'write', 'delete', 'manage_users', 'manage_projects'],
    isActive: true,
    joinDate: '2023-12-01',
    tasksAssigned: 15,
    tasksCompleted: 12
  },
  { 
    id: 'user-4', 
    name: 'رضا قاسمی', 
    avatarUrl: 'https://i.pravatar.cc/150?u=user-4', 
    role: 'توسعه‌دهنده فرانت‌اند',
    userRole: 'member',
    email: 'reza@example.com',
    permissions: ['read', 'write'],
    isActive: true,
    joinDate: '2024-01-20',
    tasksAssigned: 10,
    tasksCompleted: 8
  },
  { 
    id: 'user-5', 
    name: 'فاطمه کریمی', 
    avatarUrl: 'https://i.pravatar.cc/150?u=user-5', 
    role: 'تست کننده',
    userRole: 'viewer',
    email: 'fateme@example.com',
    permissions: ['read'],
    isActive: true,
    joinDate: '2024-03-01',
    tasksAssigned: 5,
    tasksCompleted: 4
  },
  { 
    id: 'user-6', 
    name: 'حسین رضوی', 
    avatarUrl: 'https://i.pravatar.cc/150?u=user-6', 
    role: 'مدیر پروژه',
    userRole: 'manager',
    email: 'hossein@example.com',
    permissions: ['read', 'write', 'manage_projects'],
    isActive: false,
    joinDate: '2023-11-15',
    tasksAssigned: 20,
    tasksCompleted: 18
  }
];

// Demo admin user for login
export const demoAdminUser: AuthUser = {
  id: 'admin-1',
  name: 'مدیر سیستم',
  email: 'admin@example.com',
  avatarUrl: 'https://i.pravatar.cc/150?u=admin',
  userRole: 'admin',
  permissions: ['read', 'write', 'delete', 'manage_users', 'manage_projects']
};

// Demo regular user for login
export const demoUser: AuthUser = {
  id: 'user-demo',
  name: 'کاربر عادی',
  email: 'user@example.com',
  avatarUrl: 'https://i.pravatar.cc/150?u=user-demo',
  userRole: 'member',
  permissions: ['read', 'write']
};

const today = new Date();
const tomorrow = new Date(today);
tomorrow.setDate(today.getDate() + 1);
const yesterday = new Date(today);
yesterday.setDate(today.getDate() - 1);


export const mockTasks: Task[] = [
  {
    id: 'task-1',
    title: 'طراحی وایرفریم‌های صفحه اصلی',
    description: 'طراحی دقیق وایرفریم‌ها برای صفحه اصلی وبسایت با در نظر گرفتن تجربه کاربری بهینه. شامل نسخه دسکتاپ و موبایل.',
    status: 'Done',
    priority: 'High',
    assignees: [mockUsers[0]],
    dueDate: '2024-07-15',
  },
  {
    id: 'task-2',
    title: 'توسعه API برای احراز هویت',
    description: 'ایجاد اندپوینت‌های لازم برای ثبت‌نام، ورود و مدیریت توکن‌های کاربران.',
    status: 'In Progress',
    priority: 'Urgent',
    assignees: [mockUsers[1], mockUsers[3]],
    dueDate: '2024-07-28',
  },
  {
    id: 'task-3',
    title: 'راه‌اندازی پایگاه داده PostgreSQL',
    description: 'نصب و پیکربندی اولیه پایگاه داده PostgreSQL روی سرور توسعه.',
    status: 'In Progress',
    priority: 'High',
    assignees: [mockUsers[1]],
    dueDate: '2024-07-25',
  },
  {
    id: 'task-4',
    title: 'نوشتن مستندات اولیه پروژه',
    status: 'Todo',
    priority: 'Medium',
    assignees: [mockUsers[2]],
    dueDate: today.toISOString().split('T')[0],
  },
  {
    id: 'task-5',
    title: 'تحقیق کلمات کلیدی برای SEO',
    description: 'پیدا کردن بهترین کلمات کلیدی برای بهینه‌سازی موتورهای جستجو و افزایش ترافیک ارگانیک.',
    status: 'Backlog',
    priority: 'Medium',
    assignees: [],
  },
  {
    id: 'task-6',
    title: 'طراحی لوگو و هویت بصری',
    status: 'Done',
    priority: 'High',
    assignees: [mockUsers[0]],
    dueDate: '2024-07-10',
  },
  {
    id: 'task-7',
    title: 'ایجاد کمپین تبلیغاتی در گوگل',
    status: 'Todo',
    priority: 'High',
    assignees: [mockUsers[2]],
    dueDate: tomorrow.toISOString().split('T')[0],
  },
  {
    id: 'task-8',
    title: 'تست واکنش‌گرایی وب‌سایت',
    description: 'بررسی و اطمینان از صحت نمایش وب‌سایت در دستگاه‌ها و رزولوشن‌های مختلف.',
    status: 'Todo',
    priority: 'Medium',
    assignees: [mockUsers[3]],
    dueDate: today.toISOString().split('T')[0],
  },
   {
    id: 'task-9',
    title: 'بررسی و بازبینی کدهای بخش فرانت‌اند',
    description: 'Code review برای کامپوننت‌های اصلی ری‌اکت جهت اطمینان از کیفیت و عملکرد.',
    status: 'Backlog',
    priority: 'Low',
    assignees: [mockUsers[1]],
  },
  {
    id: 'task-10',
    title: 'جلسه بررسی نیازمندی‌های مشتری',
    description: 'جلسه با مشتری برای نهایی کردن نیازمندی‌های فاز دوم پروژه.',
    status: 'Done',
    priority: 'High',
    assignees: [mockUsers[2], mockUsers[0]],
    dueDate: yesterday.toISOString().split('T')[0],
  },
  {
    id: 'task-11',
    title: 'آپدیت کردن کتابخانه‌های فرانت‌اند',
    description: 'بررسی و به‌روزرسانی تمام کتابخانه‌های مورد استفاده در پروژه React.',
    status: 'Backlog',
    priority: 'Low',
    assignees: [mockUsers[3]],
    dueDate: new Date(today.setDate(today.getDate() + 10)).toISOString().split('T')[0],
  }
];