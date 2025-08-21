import React from 'react';
import ReactDOM from 'react-dom/client';

const SimpleDashboard: React.FC = () => {
  return (
    <div style={{ 
      padding: '20px', 
      fontFamily: 'Arial, sans-serif',
      backgroundColor: '#f0f0f0',
      minHeight: '100vh'
    }}>
      <h1 style={{ color: '#333' }}>تست Dashboard ساده</h1>
      <p style={{ color: '#666' }}>اگر این متن رو می‌بینی، مشکل از Dashboard نیست.</p>
      
      <div style={{ 
        backgroundColor: '#4CAF50', 
        color: 'white', 
        padding: '10px', 
        borderRadius: '5px',
        marginTop: '10px'
      }}>
        ✅ Dashboard ساده کار می‌کنه!
      </div>
      
      <div style={{ 
        marginTop: '20px',
        padding: '20px',
        backgroundColor: 'white',
        borderRadius: '10px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
      }}>
        <h2 style={{ color: '#333', marginBottom: '10px' }}>چارت سرعت تیم</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px' }}>
          <div style={{ textAlign: 'center', padding: '10px', backgroundColor: '#f8f9fa', borderRadius: '5px' }}>
            <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#333' }}>8/12</div>
            <div style={{ fontSize: '12px', color: '#666' }}>هفته ۱</div>
          </div>
          <div style={{ textAlign: 'center', padding: '10px', backgroundColor: '#f8f9fa', borderRadius: '5px' }}>
            <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#333' }}>12/15</div>
            <div style={{ fontSize: '12px', color: '#666' }}>هفته ۲</div>
          </div>
          <div style={{ textAlign: 'center', padding: '10px', backgroundColor: '#f8f9fa', borderRadius: '5px' }}>
            <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#333' }}>6/10</div>
            <div style={{ fontSize: '12px', color: '#666' }}>هفته ۳</div>
          </div>
          <div style={{ textAlign: 'center', padding: '10px', backgroundColor: '#f8f9fa', borderRadius: '5px' }}>
            <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#333' }}>15/18</div>
            <div style={{ fontSize: '12px', color: '#666' }}>این هفته</div>
          </div>
        </div>
        <div style={{ textAlign: 'center', marginTop: '15px' }}>
          <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#333' }}>نرخ تکمیل: ۸۵٪</div>
        </div>
      </div>
    </div>
  );
};

const rootElement = document.getElementById('root');
if (rootElement) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(<SimpleDashboard />);
} else {
  console.error('Root element not found!');
}
