import React, { useEffect, useRef } from 'react';

const Graph: React.FC = () => {
  const locationChartRef = useRef<HTMLCanvasElement>(null);
  const polymerChartRef = useRef<HTMLCanvasElement>(null);
  const gaugeChartRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    // Create simple canvas-based charts
    drawLocationChart();
    drawPolymerChart();
    drawGaugeChart();
  }, []);

  const drawLocationChart = () => {
    const canvas = locationChartRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas dimensions
    canvas.width = 280;
    canvas.height = 180;

    const data = [60, 75, 55, 82];
    const labels = ['Lab A', 'Lab B', 'Lab C', 'Lab D'];
    const barWidth = 30;
    const spacing = 55;
    const maxHeight = 100;
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Create gradient
    const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
    gradient.addColorStop(0, '#667eea');
    gradient.addColorStop(1, '#764ba2');
    ctx.fillStyle = gradient;
    
    data.forEach((value, index) => {
      const barHeight = (value / 100) * maxHeight;
      const x = 30 + index * spacing;
      const y = canvas.height - barHeight - 40;
      
      ctx.fillRect(x, y, barWidth, barHeight);
      
      // Draw labels
      ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
      ctx.font = '11px Arial';
      ctx.textAlign = 'center';
      ctx.fillText(labels[index], x + barWidth / 2, canvas.height - 20);
      ctx.fillText(`${value}%`, x + barWidth / 2, y - 5);
      
      ctx.fillStyle = gradient;
    });
  };

  const drawPolymerChart = () => {
    const canvas = polymerChartRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas dimensions
    canvas.width = 180;
    canvas.height = 180;

    const data = [35, 40, 25];
    const colors = ['#f093fb', '#667eea', '#f5576c'];
    
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = 70;
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    let currentAngle = -Math.PI / 2;
    
    data.forEach((value, index) => {
      const sliceAngle = (value / 100) * 2 * Math.PI;
      
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.arc(centerX, centerY, radius, currentAngle, currentAngle + sliceAngle);
      ctx.closePath();
      
      ctx.fillStyle = colors[index];
      ctx.fill();
      
      // Add subtle shadow
      ctx.shadowBlur = 10;
      ctx.shadowColor = 'rgba(0, 0, 0, 0.2)';
      
      // Draw percentage text
      const textAngle = currentAngle + sliceAngle / 2;
      const textX = centerX + Math.cos(textAngle) * (radius / 2);
      const textY = centerY + Math.sin(textAngle) * (radius / 2);
      
      ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
      ctx.font = 'bold 14px Arial';
      ctx.textAlign = 'center';
      ctx.shadowBlur = 0;
      ctx.fillText(`${value}%`, textX, textY);
      
      currentAngle += sliceAngle;
    });
  };

  const drawGaugeChart = () => {
    const canvas = gaugeChartRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas dimensions
    canvas.width = 280;
    canvas.height = 140;

    const centerX = canvas.width / 2;
    const centerY = canvas.height - 10;
    const radius = 60;
    const value = 90;
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw background arc
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, Math.PI, 2 * Math.PI);
    ctx.lineWidth = 15;
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
    ctx.stroke();
    
    // Draw value arc with gradient
    const gradient = ctx.createLinearGradient(centerX - radius, centerY, centerX + radius, centerY);
    gradient.addColorStop(0, '#667eea');
    gradient.addColorStop(0.5, '#f093fb');
    gradient.addColorStop(1, '#ff6b9d');
    
    const valueAngle = Math.PI + (value / 100) * Math.PI;
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, Math.PI, valueAngle);
    ctx.lineWidth = 15;
    ctx.strokeStyle = gradient;
    ctx.lineCap = 'round';
    ctx.stroke();
    
    // Draw value text
    ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
    ctx.font = 'bold 32px Arial';
    ctx.textAlign = 'center';
    ctx.shadowBlur = 5;
    ctx.shadowColor = 'rgba(0, 0, 0, 0.3)';
    ctx.fillText(`${value}%`, centerX, centerY - 15);
    ctx.shadowBlur = 0;
  };

  const styles = {
    graphContent: {
      padding: '30px',
      background: 'transparent',
      maxWidth: '1200px',
      margin: '0 auto',
      minHeight: 'calc(100vh - 70px)',
    },
    analyticsTitle: {
      color: 'rgba(255, 255, 255, 0.95)',
      fontSize: '28px',
      fontWeight: '600',
      marginBottom: '40px',
      textAlign: 'center' as const,
      textShadow: '0 4px 15px rgba(0, 0, 0, 0.3)',
      letterSpacing: '0.5px',
    },
    analyticsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2, 1fr)',
      gridTemplateRows: 'auto auto',
      gap: '25px',
      marginTop: '20px',
    },
    graphCard: {
      background: 'rgba(255, 255, 255, 0.1)',
      backdropFilter: 'blur(20px)',
      borderRadius: '20px',
      padding: '25px',
      boxShadow: '0 15px 35px rgba(0, 0, 0, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.2)',
      border: '1px solid rgba(255, 255, 255, 0.2)',
      display: 'flex',
      flexDirection: 'column' as const,
      height: '350px',
      transition: 'all 0.3s ease',
    },
    graphCardFullWidth: {
      background: 'rgba(255, 255, 255, 0.1)',
      backdropFilter: 'blur(20px)',
      borderRadius: '20px',
      padding: '25px',
      boxShadow: '0 15px 35px rgba(0, 0, 0, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.2)',
      border: '1px solid rgba(255, 255, 255, 0.2)',
      display: 'flex',
      flexDirection: 'column' as const,
      height: '250px',
      gridColumn: '1 / -1',
      transition: 'all 0.3s ease',
    },
    graphTitle: {
      color: 'rgba(255, 255, 255, 0.95)',
      fontSize: '16px',
      fontWeight: '600',
      marginBottom: '15px',
      paddingLeft: '15px',
      borderLeft: '3px solid #f093fb',
      textShadow: '0 2px 8px rgba(0, 0, 0, 0.2)',
    },
    graphLegend: {
      display: 'flex',
      gap: '15px',
      marginBottom: '15px',
      flexWrap: 'wrap' as const,
      padding: '0 5px',
    },
    legendItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      color: 'rgba(255, 255, 255, 0.8)',
      fontSize: '12px',
      fontWeight: '500',
    },
    legendColor: {
      width: '10px',
      height: '10px',
      borderRadius: '50%',
    },
    graphContainer: {
      flex: 1,
      position: 'relative' as const,
      minHeight: 0,
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
    },
    canvas: {
      maxWidth: '100%',
      maxHeight: '100%',
      borderRadius: '10px',
      filter: 'drop-shadow(0 4px 12px rgba(0, 0, 0, 0.15))',
    },
  };

  return (
    <div style={styles.graphContent}>
      <h2 style={styles.analyticsTitle}>Sensor Analytics</h2>
      
      <div style={styles.analyticsGrid}>
        <div style={styles.graphCard}>
          <h3 style={styles.graphTitle}>Location Analysis</h3>
          <div style={styles.graphLegend}>
            <span style={styles.legendItem}>
              <span style={{...styles.legendColor, background: 'linear-gradient(45deg, #667eea, #764ba2)'}}></span>
              Location Performance
            </span>
          </div>
          <div style={styles.graphContainer}>
            <canvas ref={locationChartRef} style={styles.canvas} />
          </div>
        </div>
        
        <div style={styles.graphCard}>
          <h3 style={styles.graphTitle}>Polymer Distribution</h3>
          <div style={styles.graphLegend}>
            <span style={styles.legendItem}>
              <span style={{...styles.legendColor, background: '#f093fb'}}></span>
              Polymer A
            </span>
            <span style={styles.legendItem}>
              <span style={{...styles.legendColor, background: '#667eea'}}></span>
              Polymer B
            </span>
            <span style={styles.legendItem}>
              <span style={{...styles.legendColor, background: '#f5576c'}}></span>
              Polymer C
            </span>
          </div>
          <div style={styles.graphContainer}>
            <canvas ref={polymerChartRef} style={styles.canvas} />
          </div>
        </div>
        
        <div style={styles.graphCardFullWidth}>
          <h3 style={styles.graphTitle}>Microplastic Level</h3>
          <div style={styles.graphContainer}>
            <canvas ref={gaugeChartRef} style={styles.canvas} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Graph;
