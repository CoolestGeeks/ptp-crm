import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';
import { Sidebar } from './components/Sidebar';
import type { Page } from './types';

const TestApp: React.FC = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [activePage, setActivePage] = useState<Page>('home');

  return (
    <div style={{ 
      height: '100vh',
      display: 'flex',
      fontFamily: 'Arial, sans-serif'
    }}>
      <Sidebar 
        isCollapsed={isCollapsed} 
        setCollapsed={setIsCollapsed}
        activePage={activePage}
        setActivePage={setActivePage}
      />
      <div style={{ 
        flex: 1, 
        padding: '20px',
        backgroundColor: '#f0f0f0'
      }}>
        <h1 style={{ color: '#333' }}>تست Sidebar</h1>
        <p style={{ color: '#666' }}>صفحه فعال: {activePage}</p>
        <div style={{ 
          backgroundColor: '#4CAF50', 
          color: 'white', 
          padding: '10px', 
          borderRadius: '5px',
          marginTop: '10px'
        }}>
          ✅ Sidebar کار می‌کنه!
        </div>
      </div>
    </div>
  );
};

const rootElement = document.getElementById('root');
if (rootElement) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(<TestApp />);
} else {
  console.error('Root element not found!');
}
