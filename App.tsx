
import React, { useState, useMemo, useEffect } from 'react';
import { DndContext, closestCenter, DragEndEvent } from '@dnd-kit/core';
import { arrayMove } from '@dnd-kit/sortable';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { BoardView } from './components/BoardView';
import { ListView } from './components/ListView';
import { TaskDetailsPanel } from './components/TaskDetailsPanel';
import { LoginView } from './components/LoginView';
import { ProfileView } from './components/ProfileView';
import { SettingsView } from './components/SettingsView';
import { NotificationProvider } from './components/NotificationSystem';
import { generateTaskIdeas } from './services/geminiService';
import type { Task, Status, ViewType, BoardColumns, Page, AuthUser, AppSettings } from './types';
import { mockTasks } from './data/mockData';
import { Plus, BrainCircuit } from 'lucide-react';
import { HomeView } from './components/HomeView';
import { InboxView } from './components/InboxView';
import { FavoritesView } from './components/FavoritesView';
import { CalendarView } from './components/CalendarView';
import { DashboardView } from './components/DashboardView';
import { TeamView } from './components/TeamView';

const App: React.FC = () => {
  const [isSidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [tasks, setTasks] = useState<Task[]>(mockTasks);
  const [activeView, setActiveView] = useState<ViewType>('board');
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isPanelClosing, setIsPanelClosing] = useState(false);
  const [activePage, setActivePage] = useState<Page>('home');
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [settings, setSettings] = useState<AppSettings>({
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

  // Apply dark mode to document
  useEffect(() => {
    if (settings.darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [settings.darkMode]);

  const columns = useMemo<BoardColumns>(() => {
    const groupedTasks: BoardColumns = {
      'Backlog': { id: 'Backlog', title: 'بک‌لاگ', tasks: [] },
      'Todo': { id: 'Todo', title: 'برای انجام', tasks: [] },
      'In Progress': { id: 'In Progress', title: 'در حال انجام', tasks: [] },
      'Done': { id: 'Done', title: 'انجام‌شده', tasks: [] },
    };
    
    const statusOrder: Status[] = ['Backlog', 'Todo', 'In Progress', 'Done'];
    const tasksByStatus: Record<Status, Task[]> = { 'Backlog': [], 'Todo': [], 'In Progress': [], 'Done': [] };

    tasks.forEach(task => {
        if(tasksByStatus[task.status]){
            tasksByStatus[task.status].push(task);
        }
    });

    statusOrder.forEach(status => {
        groupedTasks[status].tasks = tasksByStatus[status];
    });

    return groupedTasks;
  }, [tasks]);

  const handleLogin = (user: AuthUser) => {
    setCurrentUser(user);
    setIsAuthenticated(true);
    setActivePage('home');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setIsAuthenticated(false);
    setActivePage('login');
  };

  const handleUpdateProfile = (updatedUser: AuthUser) => {
    setCurrentUser(updatedUser);
  };

  const handleNavigateToProfile = () => {
    setActivePage('profile');
  };

  const handleUpdateSettings = (newSettings: AppSettings) => {
    setSettings(newSettings);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over || active.id === over.id) {
        return;
    }

    setTasks((tasks) => {
        const oldIndex = tasks.findIndex((task) => task.id === active.id);
        const newIndex = tasks.findIndex((task) => task.id === over.id);

        if (oldIndex === -1) return tasks;

        // Dropping over a task
        if (newIndex !== -1) {
            let newTasks = arrayMove(tasks, oldIndex, newIndex);
            
            // Update status if moved to a different column
            const newStatus = over.data.current?.sortable.containerId as Status;
            if (newStatus) {
                const movedTaskIndex = newTasks.findIndex(t => t.id === active.id);
                if (newTasks[movedTaskIndex].status !== newStatus) {
                    newTasks[movedTaskIndex] = { ...newTasks[movedTaskIndex], status: newStatus };
                }
            }
            return newTasks;
        }
        
        // Dropping over a column container
        const overContainerId = over.id as Status;
        const validStatuses: Status[] = ['Backlog', 'Todo', 'In Progress', 'Done'];
        if (validStatuses.includes(overContainerId)) {
            const newTasks = [...tasks];
            const taskToUpdate = newTasks[oldIndex];
            if (taskToUpdate && taskToUpdate.status !== overContainerId) {
                newTasks[oldIndex] = { ...taskToUpdate, status: overContainerId };
                const movedTask = newTasks.splice(oldIndex, 1)[0];
                newTasks.push(movedTask);
                return newTasks;
            }
        }
        
        return tasks;
    });
};

  const handleTaskSelect = (task: Task) => {
    setSelectedTask(task);
  };
  
  const handleUpdateTask = (updatedTask: Task) => {
    setTasks(tasks.map(task => task.id === updatedTask.id ? updatedTask : task));
    if (selectedTask && selectedTask.id === updatedTask.id) {
        setSelectedTask(updatedTask);
    }
  };

  const handleGenerateTasks = async () => {
    setIsGenerating(true);
    try {
        const newIdeas = await generateTaskIdeas("یک کمپین بازاریابی دیجیتال");
        const newTasks: Task[] = newIdeas.map((idea, index) => ({
            id: `task-${Date.now()}-${index}`,
            title: idea.title,
            description: idea.description,
            status: 'Backlog',
            priority: 'Medium',
            assignees: [],
            dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0] // 1 week from now
        }));
        setTasks(prev => [...prev, ...newTasks]);
    } catch (error) {
        console.error("Failed to generate tasks:", error);
        alert("خطا در تولید وظایف با هوش مصنوعی. لطفاً دوباره تلاش کنید.");
    } finally {
        setIsGenerating(false);
    }
  };

  const handleAddTask = () => {
    const newTask: Task = {
        id: `task-${Date.now()}`,
        title: 'وظیفه جدید',
        description: '',
        status: 'Backlog',
        priority: 'Medium',
        assignees: [],
        dueDate: new Date().toISOString().split('T')[0]
    };
    setTasks(prev => [newTask, ...prev]);
    setSelectedTask(newTask);
  };
  
  const handleClosePanel = () => {
    setIsPanelClosing(true);
    setTimeout(() => {
        setSelectedTask(null);
        setIsPanelClosing(false);
    }, 300); // Match animation duration
  };

  // Show login page if not authenticated
  if (!isAuthenticated) {
    return (
      <NotificationProvider>
        <LoginView onLogin={handleLogin} />
      </NotificationProvider>
    );
  }

  const renderContent = () => {
    switch(activePage) {
      case 'home':
        return <HomeView tasks={tasks} />;
      case 'inbox':
        return <InboxView />;
      case 'favorites':
        return <FavoritesView tasks={tasks} />;
      case 'calendar':
        return <CalendarView tasks={tasks}/>;
      case 'dashboard':
        return <DashboardView tasks={tasks} />;
      case 'team':
        return <TeamView currentUserRole={currentUser?.userRole || 'member'} />;
      case 'profile':
        return currentUser ? (
          <ProfileView 
            user={currentUser} 
            onUpdateProfile={handleUpdateProfile}
            onBack={() => setActivePage('home')}
          />
        ) : null;
      case 'settings':
        return currentUser ? (
          <SettingsView 
            currentUser={currentUser}
            onBack={() => setActivePage('home')}
            onUpdateSettings={handleUpdateSettings}
          />
        ) : null;
      case 'project':
        return (
          <>
            <div className="flex justify-between items-center mb-4">
                <h1 className="text-2xl font-bold text-on-surface">پروژه بازاریابی ققنوس</h1>
                <div className="flex items-center gap-2">
                   <button onClick={handleAddTask} className="flex items-center gap-2 surface-2 border outline-variant text-on-surface px-4 py-2 rounded-lg hover:surface-3 transition-colors text-sm font-medium">
                      <Plus size={16} />
                      وظیفه جدید
                   </button>
                   <button 
                      onClick={handleGenerateTasks}
                      disabled={isGenerating}
                      className="flex items-center gap-2 primary text-on-primary px-4 py-2 rounded-lg hover:opacity-90 transition-colors text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                   >
                      {isGenerating ? (
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      ) : (
                          <BrainCircuit size={16} />
                      )}
                      {isGenerating ? 'در حال تولید...' : 'پیشنهاد وظیفه با AI'}
                   </button>
                </div>
            </div>
            <DndContext onDragEnd={handleDragEnd} collisionDetection={closestCenter}>
              {activeView === 'board' ? <BoardView columns={columns} onTaskSelect={handleTaskSelect} selectedTask={selectedTask} /> : <ListView tasks={tasks} onTaskSelect={handleTaskSelect} selectedTask={selectedTask} />}
            </DndContext>
          </>
        );
      default:
        return <div>Page not found</div>;
    }
  };

  return (
    <NotificationProvider>
      <div className={`h-screen w-screen surface-0 text-on-surface font-sans flex overflow-hidden ${settings.display.compactMode ? 'text-sm' : ''}`}>
        <Sidebar 
          isCollapsed={isSidebarCollapsed} 
          setCollapsed={setSidebarCollapsed}
          activePage={activePage}
          setActivePage={setActivePage}
         />
        <div className="flex-1 flex flex-col min-w-0">
          <Header 
            activeView={activeView} 
            setActiveView={setActiveView} 
            showViewSwitcher={activePage === 'project'} 
            currentUser={currentUser}
            onLogout={handleLogout}
            onNavigateToProfile={handleNavigateToProfile}
          />
          <main className="flex-1 overflow-auto p-6">
            {renderContent()}
          </main>
        </div>
        {selectedTask && (activePage === 'project' || activePage === 'favorites') && <TaskDetailsPanel task={selectedTask} onClose={handleClosePanel} onUpdateTask={handleUpdateTask} isClosing={isPanelClosing} />}
      </div>
    </NotificationProvider>
  );
};

export default App;