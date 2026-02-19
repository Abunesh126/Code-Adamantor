import React, { useState } from 'react';

const Settings: React.FC = () => {
  const [selectedLanguage, setSelectedLanguage] = useState('en');
  const [deviceName, setDeviceName] = useState('');

  const languages = [
    { value: 'en', label: 'English' },
    { value: 'de', label: 'Deutsch' },
    { value: 'fr', label: 'Français' },
    { value: 'es', label: 'Español' },
    { value: 'pt', label: 'Português' },
    { value: 'ru', label: 'Русский язык' },
    { value: 'nl', label: 'Nederlands' },
    { value: 'it', label: 'Italiano' },
    { value: 'ar', label: 'العربية' },
    { value: 'hi', label: 'हिन्दी' },
    { value: 'zh', label: '中文' },
    { value: 'ja', label: '日本語' },
  ];

  const handleLanguageChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedLanguage(event.target.value);
    console.log('Language changed to:', event.target.value);
  };

  const handleDeviceNameChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setDeviceName(event.target.value);
  };

  const handleLogout = () => {
    alert('Logging out...');
    // Add logout functionality here
  };

  const styles = {
    settingsContent: {
      maxWidth: '900px',
      margin: '0 auto',
      padding: '30px',
      minHeight: 'calc(100vh - 70px)',
      background: 'transparent',
    },
    settingsTitle: {
      color: 'rgba(255, 255, 255, 0.95)',
      fontSize: '28px',
      fontWeight: '600',
      marginBottom: '40px',
      textAlign: 'center' as const,
      textShadow: '0 4px 15px rgba(0, 0, 0, 0.3)',
      letterSpacing: '0.5px',
    },
    userInfo: {
      display: 'flex',
      alignItems: 'center',
      gap: '25px',
      marginBottom: '40px',
      background: 'rgba(255, 255, 255, 0.1)',
      backdropFilter: 'blur(20px)',
      borderRadius: '20px',
      padding: '25px',
      boxShadow: '0 15px 35px rgba(0, 0, 0, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.2)',
      border: '1px solid rgba(255, 255, 255, 0.2)',
    },
    userAvatar: {
      width: '70px',
      height: '70px',
      background: '#1F2937',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'white',
      fontSize: '24px',
    },
    userDetails: {
      display: 'flex',
      flexDirection: 'column' as const,
    },
    userName: {
      fontSize: '18px',
      color: '#1F2937',
      marginBottom: '4px',
      fontWeight: '600',
    },
    userEmail: {
      color: '#6B7280',
      fontSize: '14px',
    },
    languageSection: {
      background: 'white',
      borderRadius: '8px',
      padding: '30px',
      marginBottom: '30px',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    },
    sectionTitle: {
      fontSize: '18px',
      color: '#1F2937',
      marginBottom: '20px',
      fontWeight: '600',
    },
    languageDropdown: {
      marginTop: '20px',
    },
    languageSelect: {
      width: '100%',
      padding: '12px',
      border: '2px solid #E5E7EB',
      borderRadius: '6px',
      fontSize: '16px',
      color: '#1F2937',
      background: '#F9FAFB',
      cursor: 'pointer',
      transition: 'all 0.3s',
      appearance: 'none' as const,
      backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`,
      backgroundRepeat: 'no-repeat',
      backgroundPosition: 'right 12px center',
      backgroundSize: '16px',
    },
    deviceSection: {
      background: 'white',
      borderRadius: '8px',
      padding: '30px',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    },
    deviceInput: {
      width: '100%',
      padding: '12px',
      border: '2px solid #E5E7EB',
      borderRadius: '6px',
      marginTop: '10px',
      fontSize: '16px',
      color: '#1F2937',
      background: '#F9FAFB',
      transition: 'all 0.3s',
      boxSizing: 'border-box' as const,
    },
    logoutBtn: {
      position: 'fixed' as const,
      bottom: '30px',
      right: '30px',
      background: 'white',
      color: '#1F2937',
      border: '2px solid #1F2937',
      padding: '10px 20px',
      borderRadius: '6px',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      transition: 'all 0.3s',
      fontSize: '16px',
      fontWeight: '500',
    },
  };

  return (
    <div style={styles.settingsContent}>
      <div style={styles.userInfo}>
        <div style={styles.userAvatar}>👤</div>
        <div style={styles.userDetails}>
          <h3 style={styles.userName}>user</h3>
          <p style={styles.userEmail}>user@gmail.com</p>
        </div>
      </div>

      <div style={styles.languageSection}>
        <h3 style={styles.sectionTitle}>Choose your language:</h3>
        <div style={styles.languageDropdown}>
          <select
            value={selectedLanguage}
            onChange={handleLanguageChange}
            style={styles.languageSelect}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#9CA3AF';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#E5E7EB';
            }}
            onFocus={(e) => {
              e.currentTarget.style.outline = 'none';
              e.currentTarget.style.borderColor = '#2563EB';
              e.currentTarget.style.boxShadow = '0 0 0 3px rgba(37, 99, 235, 0.1)';
            }}
            onBlur={(e) => {
              e.currentTarget.style.borderColor = '#E5E7EB';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            {languages.map((lang) => (
              <option key={lang.value} value={lang.value}>
                {lang.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div style={styles.deviceSection}>
        <h3 style={styles.sectionTitle}>Device Name:</h3>
        <input
          type="text"
          value={deviceName}
          onChange={handleDeviceNameChange}
          placeholder="Enter device name"
          style={styles.deviceInput}
          onFocus={(e) => {
            e.currentTarget.style.outline = 'none';
            e.currentTarget.style.borderColor = '#2563EB';
            e.currentTarget.style.boxShadow = '0 0 0 3px rgba(37, 99, 235, 0.1)';
          }}
          onBlur={(e) => {
            e.currentTarget.style.borderColor = '#E5E7EB';
            e.currentTarget.style.boxShadow = 'none';
          }}
        />
      </div>

      <button
        style={styles.logoutBtn}
        onClick={handleLogout}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = '#1F2937';
          e.currentTarget.style.color = 'white';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = 'white';
          e.currentTarget.style.color = '#1F2937';
        }}
      >
        <span>→</span>
        <span>logout</span>
      </button>
    </div>
  );
};

export default Settings;
