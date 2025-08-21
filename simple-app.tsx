import React from 'react';
import ReactDOM from 'react-dom/client';

const SimpleApp: React.FC = () => {
  return (
    <div style={{ 
      padding: '20px', 
      fontFamily: 'Arial, sans-serif',
      backgroundColor: '#f0f0f0',
      minHeight: '100vh'
    }}>
      <h1 style={{ color: '#333' }}>تست App ساده</h1>
      <p style={{ color: '#666' }}>اگر این متن رو می‌بینی، مشکل از App اصلی نیست.</p>
      <div style={{ 
        backgroundColor: '#4CAF50', 
        color: 'white', 
        padding: '10px', 
        borderRadius: '5px',
        marginTop: '10px'
      }}>
        ✅ App ساده کار می‌کنه!
      </div>
    </div>
  );
};

const rootElement = document.getElementById('root');
if (rootElement) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(<SimpleApp />);
} else {
  console.error('Root element not found!');
}
