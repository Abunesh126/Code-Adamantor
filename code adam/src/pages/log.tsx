import React from 'react';

interface LogEntry {
  id: number;
  date: string;
  time: string;
  location: string;
  value: number;
  percentage: string;
  plusValue: string;
}

const Log: React.FC = () => {
  const logData: LogEntry[] = [
    {
      id: 1,
      date: '14-09-2025',
      time: '14:00',
      location: 'Lab A',
      value: 45,
      percentage: '60%',
      plusValue: '+10',
    },
    {
      id: 2,
      date: '14-09-2025',
      time: '15:30',
      location: 'Lab B',
      value: 52,
      percentage: '75%',
      plusValue: '+15',
    },
    {
      id: 3,
      date: '14-09-2025',
      time: '16:45',
      location: 'Lab C',
      value: 38,
      percentage: '55%',
      plusValue: '+5',
    },
    {
      id: 4,
      date: '15-09-2025',
      time: '09:15',
      location: 'Lab D',
      value: 67,
      percentage: '82%',
      plusValue: '+20',
    },
  ];

  const styles = {
    logContainer: {
      padding: '30px',
      minHeight: 'calc(100vh - 70px)',
      background: 'transparent',
    },
    logTitle: {
      color: 'rgba(255, 255, 255, 0.95)',
      fontSize: '28px',
      fontWeight: '600',
      marginBottom: '30px',
      textAlign: 'center' as const,
      textShadow: '0 4px 15px rgba(0, 0, 0, 0.3)',
      letterSpacing: '0.5px',
    },
    tableContainer: {
      background: 'rgba(255, 255, 255, 0.1)',
      backdropFilter: 'blur(20px)',
      borderRadius: '20px',
      padding: '25px',
      boxShadow: '0 15px 35px rgba(0, 0, 0, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.2)',
      border: '1px solid rgba(255, 255, 255, 0.2)',
      overflow: 'hidden',
    },
    logTable: {
      width: '100%',
      background: 'transparent',
      borderRadius: '15px',
      overflow: 'hidden',
      borderCollapse: 'collapse' as const,
    },
    tableHeader: {
      background: 'rgba(255, 255, 255, 0.15)',
      backdropFilter: 'blur(10px)',
      padding: '15px 20px',
      textAlign: 'left' as const,
      fontWeight: '600',
      color: 'rgba(255, 255, 255, 0.95)',
      border: 'none',
      borderBottom: '1px solid rgba(255, 255, 255, 0.2)',
      textShadow: '0 2px 4px rgba(0, 0, 0, 0.2)',
    },
    tableCell: {
      padding: '15px 20px',
      borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
      color: 'rgba(255, 255, 255, 0.9)',
      backgroundColor: 'transparent',
    },
    tableRow: {
      transition: 'all 0.3s ease',
      backdropFilter: 'blur(5px)',
    },
  };

  return (
    <div style={styles.logContainer}>
      <h2 style={styles.logTitle}>Sensor Data Log</h2>
      <div style={styles.tableContainer}>
        <table style={styles.logTable}>
          <thead>
            <tr>
              <th style={styles.tableHeader}>S.no</th>
              <th style={styles.tableHeader}>Date</th>
              <th style={styles.tableHeader}>Time</th>
              <th style={styles.tableHeader}>Location</th>
              <th style={styles.tableHeader}>Value</th>
              <th style={styles.tableHeader}>Percentage</th>
              <th style={styles.tableHeader}>+Value</th>
            </tr>
          </thead>
          <tbody>
            {logData.map((entry) => (
              <tr 
                key={entry.id} 
                style={styles.tableRow}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.15)';
                  e.currentTarget.style.transform = 'scale(1.02)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                  e.currentTarget.style.transform = 'scale(1)';
                }}
              >
                <td style={styles.tableCell}>{entry.id}</td>
                <td style={styles.tableCell}>{entry.date}</td>
                <td style={styles.tableCell}>{entry.time}</td>
                <td style={styles.tableCell}>{entry.location}</td>
                <td style={styles.tableCell}>{entry.value}</td>
                <td style={styles.tableCell}>{entry.percentage}</td>
                <td style={styles.tableCell}>{entry.plusValue}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Log;
