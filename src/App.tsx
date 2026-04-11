import React, { useState } from 'react';
import BasicMode from './modes/BasicMode';
import AdvancedMode from './modes/AdvancedMode';

const App: React.FC = () => {
  const [mode, setMode] = useState<'basic' | 'advanced'>('basic');

  const toggleMode = () => {
    setMode(prev => prev === 'basic' ? 'advanced' : 'basic');
  };

  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative' }}>
      {/* Mode Switcher Button */}
      <div style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', zIndex: 100 }}>
        <button
          onClick={toggleMode}
          style={{
            padding: '0.6rem 1.2rem',
            borderRadius: '9999px',
            backgroundColor: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            color: 'white',
            cursor: 'pointer',
            backdropFilter: 'blur(10px)',
            fontFamily: '"Inter", sans-serif',
            fontSize: '0.875rem',
            fontWeight: 600,
            transition: 'all 0.3s ease',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.15)';
            e.currentTarget.style.transform = 'translateY(-1px)';
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.05)';
            e.currentTarget.style.transform = 'none';
          }}
        >
          {mode === 'basic' ? 'Switch to Advanced' : 'Switch to Basic'}
        </button>
      </div>

      {mode === 'basic' ? <BasicMode /> : <AdvancedMode />}
    </div>
  );
};

export default App;
