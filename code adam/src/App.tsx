import { useState } from 'react';
import './App.css';
import Home from './pages/home';
import Log from './pages/log';
import Graph from './pages/graph';
import Settings from './pages/setting';

function App() {
  const [currentSection, setCurrentSection] = useState<'home' | 'log' | 'graph' | 'settings'>('home');

  const showContent = (section: 'home' | 'log' | 'graph' | 'settings') => {
    setCurrentSection(section);
  };

  const styles = {
    container: {
      background: '#000000',
      backgroundSize: '400% 400%',
      border: 'none',
      borderRadius: '0',
      width: '100%',
      minHeight: '100vh',
      boxShadow: 'none',
      overflow: 'hidden',
      position: 'relative' as const,
    },
    header: {
      background: 'rgba(255, 255, 255, 0.05)',
      backdropFilter: 'blur(25px)',
      height: '70px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 30px',
      color: 'rgba(255, 255, 255, 0.95)',
      borderBottom: '1px solid rgba(0, 255, 255, 0.2)',
      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
    },
    navLinks: {
      display: 'flex',
      gap: '30px',
      alignItems: 'center',
    },
    navLink: {
      color: 'rgba(255, 255, 255, 0.9)',
      textDecoration: 'none',
      fontSize: '16px',
      fontWeight: '500',
      padding: '10px 20px',
      borderRadius: '12px',
      transition: 'all 0.3s ease',
      cursor: 'pointer',
      background: 'rgba(255, 255, 255, 0.08)',
      backdropFilter: 'blur(15px)',
      border: '1px solid rgba(255, 255, 255, 0.15)',
      textShadow: '0 2px 8px rgba(0, 255, 255, 0.3)',
    },
    activeNavLink: {
      background: 'rgba(0, 255, 255, 0.15)',
      boxShadow: '0 4px 20px rgba(0, 255, 255, 0.3)',
      color: 'rgba(255, 255, 255, 1)',
    },
    statusIcons: {
      display: 'flex',
      gap: '20px',
      alignItems: 'center',
    },
    iconBattery: {
      width: '32px',
      height: '18px',
      background: 'rgba(0, 255, 255, 0.3)',
      borderRadius: '4px',
      position: 'relative' as const,
      border: '1px solid rgba(0, 255, 255, 0.6)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '9px',
      color: 'rgba(255, 255, 255, 0.95)',
      fontWeight: 'bold',
      boxShadow: '0 2px 12px rgba(0, 255, 255, 0.4)',
      backdropFilter: 'blur(8px)',
    },
    batteryTip: {
      position: 'absolute' as const,
      right: '-3px',
      top: '5px',
      width: '2px',
      height: '8px',
      background: 'rgba(0, 255, 255, 0.9)',
      borderRadius: '0 1px 1px 0',
    },
    iconWifi: {
      width: '28px',
      height: '28px',
      background: 'rgba(255, 255, 255, 0.08)',
      backdropFilter: 'blur(10px)',
      position: 'relative' as const,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: '6px',
      border: '1px solid rgba(0, 255, 255, 0.3)',
    },
    iconBluetooth: {
      width: '28px',
      height: '28px',
      background: 'rgba(255, 255, 255, 0.08)',
      backdropFilter: 'blur(10px)',
      position: 'relative' as const,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: '6px',
      border: '1px solid rgba(0, 255, 255, 0.3)',
    },
    content: {
      padding: '0',
      minHeight: 'calc(100vh - 70px)',
      background: 'transparent',
    },
  };

  const renderContent = () => {
    switch (currentSection) {
      case 'home':
        return <Home onNavigateToGraph={() => showContent('graph')} />;
      case 'log':
        return <Log />;
      case 'graph':
        return <Graph />;
      case 'settings':
        return <Settings />;
      default:
        return <Home onNavigateToGraph={() => showContent('graph')} />;
    }
  };

  return (
    <>
      <div style={styles.container}>
      <div style={styles.header}>
        <div style={styles.navLinks}>
          <button 
            style={{
              ...styles.navLink,
              ...(currentSection === 'home' ? styles.activeNavLink : {})
            }}
            onClick={() => showContent('home')}
            onMouseEnter={(e) => {
              if (currentSection !== 'home') {
                e.currentTarget.style.background = 'rgba(0, 255, 255, 0.15)';
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 6px 20px rgba(0, 255, 255, 0.25)';
              }
            }}
            onMouseLeave={(e) => {
              if (currentSection !== 'home') {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.08)';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }
            }}
          >
            Home
          </button>
          <button 
            style={{
              ...styles.navLink,
              ...(currentSection === 'log' ? styles.activeNavLink : {})
            }}
            onClick={() => showContent('log')}
            onMouseEnter={(e) => {
              if (currentSection !== 'log') {
                e.currentTarget.style.background = 'rgba(0, 255, 255, 0.15)';
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 6px 20px rgba(0, 255, 255, 0.25)';
              }
            }}
            onMouseLeave={(e) => {
              if (currentSection !== 'log') {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.08)';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }
            }}
          >
            Log
          </button>
          <button 
            style={{
              ...styles.navLink,
              ...(currentSection === 'graph' ? styles.activeNavLink : {})
            }}
            onClick={() => showContent('graph')}
            onMouseEnter={(e) => {
              if (currentSection !== 'graph') {
                e.currentTarget.style.background = 'rgba(0, 255, 255, 0.15)';
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 6px 20px rgba(0, 255, 255, 0.25)';
              }
            }}
            onMouseLeave={(e) => {
              if (currentSection !== 'graph') {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.08)';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }
            }}
          >
            Graph
          </button>
          <button 
            style={{
              ...styles.navLink,
              ...(currentSection === 'settings' ? styles.activeNavLink : {})
            }}
            onClick={() => showContent('settings')}
            onMouseEnter={(e) => {
              if (currentSection !== 'settings') {
                e.currentTarget.style.background = 'rgba(0, 255, 255, 0.15)';
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 6px 20px rgba(0, 255, 255, 0.25)';
              }
            }}
            onMouseLeave={(e) => {
              if (currentSection !== 'settings') {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.08)';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }
            }}
          >
            Setting
          </button>
        </div>
        <div style={styles.statusIcons}>
          <div style={styles.iconBattery}>
            85%
            <div style={styles.batteryTip}></div>
          </div>
          <div style={styles.iconWifi}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="rgba(255, 255, 255, 0.9)">
              <path d="M1 9l2 2c4.97-4.97 13.03-4.97 18 0l2-2C16.93 2.93 7.08 2.93 1 9zm8 8l3 3 3-3c-1.65-1.66-4.34-1.66-6 0zm-4-4l2 2c2.76-2.76 7.24-2.76 10 0l2-2C15.14 9.14 8.87 9.14 5 13z"/>
            </svg>
          </div>
          <div style={styles.iconBluetooth}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="rgba(255, 255, 255, 0.9)">
              <path d="M17.71 7.71L12 2h-1v7.59L6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 11 14.41V22h1l5.71-5.71L13.41 12l4.3-4.29zM13 5.83l1.88 1.88L13 9.59zm1.88 10.46L13 18.17v-3.76l1.88 1.88z"/>
            </svg>
          </div>
        </div>
      </div>

      <div style={styles.content}>
        {renderContent()}
      </div>
    </div>
    </>
  );
}

export default App;
