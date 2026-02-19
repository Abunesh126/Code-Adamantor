import React, { useState } from 'react';

interface HomeProps {
  onNavigateToGraph?: () => void;
}

const Home: React.FC<HomeProps> = ({ onNavigateToGraph }) => {
  const [isChatbotOpen, setIsChatbotOpen] = useState(false);
  const [messages, setMessages] = useState<{text: string, isUser: boolean}[]>([
    { text: "Hi! I'm your Microplastic Assistant. I can help you understand water quality data, microplastic measurements, and environmental insights. How can I assist you today?", isUser: false }
  ]);
  const [currentMessage, setCurrentMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // API Configuration
  const API_KEY = 'AIzaSyDRCqsc9NShwyBByU6a6UEGAeQcs1lPP9w';
  const API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent';

  const sendMessageToGemini = async (message: string) => {
    try {
      setIsLoading(true);
      
      const prompt = `You are a specialized AI assistant for microplastic monitoring systems. 
      The user is working with a dashboard that shows:
      - Current microplastic level: 90%
      - Current reading: 4.5 mg/L
      - Average today: 3.2 mg/L  
      - Threshold: 5.0 mg/L
      
      Please provide helpful, accurate information about microplastics, water quality, environmental impact, and data interpretation. Keep responses concise but informative.
      
      User question: ${message}`;

      const response = await fetch(`${API_URL}?key=${API_KEY}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: prompt
            }]
          }]
        })
      });

      if (!response.ok) {
        throw new Error('Failed to get response from AI');
      }

      const data = await response.json();
      const aiResponse = data.candidates[0].content.parts[0].text;
      
      setMessages(prev => [...prev, 
        { text: message, isUser: true },
        { text: aiResponse, isUser: false }
      ]);
      
    } catch (error) {
      console.error('Error:', error);
      setMessages(prev => [...prev, 
        { text: message, isUser: true },
        { text: "I apologize, but I'm having trouble connecting right now. Please try again later.", isUser: false }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSendMessage = async () => {
    if (currentMessage.trim() === '') return;
    
    await sendMessageToGemini(currentMessage);
    setCurrentMessage('');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const styles = {
    // ... existing styles ...
    container: {
      width: '100%',
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column' as const,
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      position: 'relative' as const,
      background: '#000000',
      overflow: 'hidden',
    },
    dashboardContent: {
      textAlign: 'center' as const,
      padding: '60px 40px',
      maxWidth: '900px',
      width: '100%',
      margin: '0 auto',
      background: 'rgba(255, 255, 255, 0.02)',
      backdropFilter: 'blur(25px)',
      borderRadius: '30px',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      boxShadow: '0 20px 60px rgba(0, 255, 255, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.05)',
      position: 'relative' as const,
      zIndex: 10,
    },
    metricTitle: {
      fontSize: '32px',
      color: 'rgba(255, 255, 255, 0.98)',
      marginBottom: '50px',
      fontWeight: '600',
      textShadow: '0 4px 20px rgba(0, 255, 255, 0.3), 0 0 40px rgba(255, 255, 255, 0.1)',
      letterSpacing: '0.5px',
    },
    gaugeContainer: {
      width: '450px',
      height: '280px',
      margin: '0 auto 40px',
      position: 'relative' as const,
      padding: '30px',
      background: 'rgba(0, 0, 0, 0.3)',
      backdropFilter: 'blur(30px)',
      borderRadius: '25px',
      boxShadow: '0 20px 50px rgba(0, 255, 255, 0.15), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
      border: '1px solid rgba(0, 255, 255, 0.2)',
    },
    gauge: {
      width: '100%',
      height: '100%',
      filter: 'drop-shadow(0 4px 8px rgba(0, 0, 0, 0.1))',
    },
    gaugeValue: {
      position: 'absolute' as const,
      top: '55%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
      fontSize: '64px',
      fontWeight: 'bold',
      color: 'rgba(255, 255, 255, 0.98)',
      textShadow: '0 4px 15px rgba(0, 255, 255, 0.5), 0 0 30px rgba(255, 255, 255, 0.2)',
    },
    measurementsContainer: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: '20px',
      margin: '40px 0',
      maxWidth: '600px',
      width: '100%',
    },
    measurementCard: {
      background: 'rgba(0, 0, 0, 0.4)',
      backdropFilter: 'blur(20px)',
      padding: '25px',
      borderRadius: '20px',
      boxShadow: '0 15px 35px rgba(0, 255, 255, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
      border: '1px solid rgba(0, 255, 255, 0.2)',
      transition: 'all 0.3s ease',
    },
    measurementValue: {
      fontSize: '28px',
      fontWeight: 'bold',
      color: '#00ffff',
      marginBottom: '8px',
      textShadow: '0 2px 10px rgba(0, 255, 255, 0.5), 0 0 20px rgba(0, 255, 255, 0.3)',
    },
    measurementLabel: {
      fontSize: '14px',
      color: 'rgba(255, 255, 255, 0.9)',
      fontWeight: '500',
    },
    measurementUnit: {
      fontSize: '12px',
      color: 'rgba(255, 255, 255, 0.7)',
    },
    viewDashboardBtn: {
      background: 'linear-gradient(135deg, rgba(0, 255, 255, 0.2) 0%, rgba(255, 255, 255, 0.1) 100%)',
      color: 'rgba(255, 255, 255, 0.98)',
      border: '1px solid rgba(0, 255, 255, 0.3)',
      padding: '18px 40px',
      borderRadius: '15px',
      fontSize: '18px',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      boxShadow: '0 10px 30px rgba(0, 255, 255, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
      backdropFilter: 'blur(15px)',
      marginTop: '30px',
      textShadow: '0 2px 8px rgba(0, 255, 255, 0.3)',
    },
    chatbotIcon: {
      position: 'fixed' as const,
      bottom: '30px',
      left: '30px',
      width: '65px',
      height: '65px',
      background: 'linear-gradient(135deg, rgba(0, 255, 255, 0.3) 0%, rgba(255, 255, 255, 0.1) 100%)',
      backdropFilter: 'blur(20px)',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      boxShadow: '0 15px 40px rgba(0, 255, 255, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.2)',
      transition: 'all 0.3s ease',
      zIndex: 1000,
      border: '1px solid rgba(0, 255, 255, 0.4)',
    },
    chatbotModal: {
      position: 'fixed' as const,
      bottom: '110px',
      left: '30px',
      width: '420px',
      height: '600px',
      background: 'rgba(0, 0, 0, 0.5)',
      backdropFilter: 'blur(30px)',
      borderRadius: '25px',
      boxShadow: '0 25px 60px rgba(0, 255, 255, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
      border: '1px solid rgba(0, 255, 255, 0.3)',
      display: isChatbotOpen ? 'flex' : 'none',
      flexDirection: 'column' as const,
      zIndex: 999,
    },
    chatbotHeader: {
      background: 'linear-gradient(135deg, rgba(0, 255, 255, 0.3) 0%, rgba(255, 255, 255, 0.1) 100%)',
      color: 'rgba(255, 255, 255, 0.98)',
      padding: '20px 25px',
      borderRadius: '25px 25px 0 0',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      backdropFilter: 'blur(15px)',
      textShadow: '0 2px 8px rgba(0, 255, 255, 0.3)',
    },
    chatbotBody: {
      flex: 1,
      padding: '15px',
      display: 'flex',
      flexDirection: 'column' as const,
      overflow: 'hidden',
    },
    messagesContainer: {
      flex: 1,
      overflowY: 'auto' as const,
      padding: '10px',
      marginBottom: '15px',
    },
    message: {
      marginBottom: '15px',
      display: 'flex',
      alignItems: 'flex-start',
    },
    userMessage: {
      justifyContent: 'flex-end',
    },
    aiMessage: {
      justifyContent: 'flex-start',
    },
    messageBubble: {
      maxWidth: '80%',
      padding: '12px 16px',
      borderRadius: '18px',
      fontSize: '14px',
      lineHeight: '1.4',
    },
    userBubble: {
      background: 'linear-gradient(135deg, rgba(0, 255, 255, 0.3) 0%, rgba(255, 255, 255, 0.1) 100%)',
      color: 'rgba(255, 255, 255, 0.95)',
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(0, 255, 255, 0.2)',
    },
    aiBubble: {
      background: 'rgba(255, 255, 255, 0.05)',
      color: 'rgba(255, 255, 255, 0.9)',
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(255, 255, 255, 0.1)',
    },
    inputContainer: {
      display: 'flex',
      gap: '10px',
      alignItems: 'flex-end',
    },
    messageInput: {
      flex: 1,
      padding: '12px 16px',
      background: 'rgba(255, 255, 255, 0.1)',
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(255, 255, 255, 0.2)',
      borderRadius: '20px',
      fontSize: '14px',
      color: 'rgba(255, 255, 255, 0.9)',
      outline: 'none',
      resize: 'none' as const,
      minHeight: '40px',
      maxHeight: '100px',
    },
    sendButton: {
      padding: '12px 20px',
      background: 'linear-gradient(135deg, rgba(0, 255, 255, 0.3) 0%, rgba(255, 255, 255, 0.1) 100%)',
      border: '1px solid rgba(0, 255, 255, 0.3)',
      borderRadius: '20px',
      color: 'rgba(255, 255, 255, 0.95)',
      cursor: 'pointer',
      fontSize: '14px',
      backdropFilter: 'blur(10px)',
      transition: 'all 0.3s ease',
    },
    closeBtn: {
      background: 'rgba(255, 255, 255, 0.1)',
      border: '1px solid rgba(255, 255, 255, 0.2)',
      color: 'rgba(255, 255, 255, 0.9)',
      fontSize: '20px',
      cursor: 'pointer',
      padding: '8px 12px',
      borderRadius: '8px',
      backdropFilter: 'blur(10px)',
      transition: 'all 0.3s ease',
    },
    loadingIndicator: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      color: 'rgba(255, 255, 255, 0.7)',
      fontSize: '12px',
      padding: '10px 16px',
    },
  };

  const toggleChatbot = () => {
    setIsChatbotOpen(!isChatbotOpen);
  };

  return (
    <div style={styles.container}>
      <div style={styles.dashboardContent}>
        <h2 style={styles.metricTitle}>Microplastic Level Monitor</h2>
        
        <div style={styles.gaugeContainer}>
          <svg style={styles.gauge} viewBox="0 0 240 140">
            <defs>
              <linearGradient id="gaugeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(255, 255, 255, 0.8)" />
                <stop offset="50%" stopColor="#00ffff" />
                <stop offset="100%" stopColor="rgba(0, 255, 255, 0.6)" />
              </linearGradient>
              <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
                <feMerge> 
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
            </defs>
            <path 
              d="M30 110 A 80 80 0 1 1 210 110" 
              fill="none" 
              stroke="rgba(255, 255, 255, 0.2)" 
              strokeWidth="16"
            />
            <path 
              d="M30 110 A 80 80 0 1 1 210 110" 
              fill="none" 
              stroke="url(#gaugeGradient)" 
              strokeWidth="16" 
              strokeDasharray="414" 
              strokeDashoffset="41.4"
              filter="url(#glow)"
              strokeLinecap="round"
            />
          </svg>
          <div style={styles.gaugeValue}>90%</div>
        </div>

        <div style={styles.measurementsContainer}>
          <div style={styles.measurementCard}>
            <div style={styles.measurementValue}>4.5</div>
            <div style={styles.measurementLabel}>Current Reading</div>
            <div style={styles.measurementUnit}>mg/L</div>
          </div>
          
          <div style={styles.measurementCard}>
            <div style={{...styles.measurementValue, color: '#00ffff'}}>3.2</div>
            <div style={styles.measurementLabel}>Average Today</div>
            <div style={styles.measurementUnit}>mg/L</div>
          </div>
          
          <div style={styles.measurementCard}>
            <div style={{...styles.measurementValue, color: '#00ffff'}}>5.0</div>
            <div style={styles.measurementLabel}>Threshold</div>
            <div style={styles.measurementUnit}>mg/L</div>
          </div>
        </div>
        
        <button 
          style={styles.viewDashboardBtn}
          onClick={() => onNavigateToGraph && onNavigateToGraph()}
        >
          View Dashboard
        </button>
      </div>

      {/* Chatbot Icon */}
      <div style={styles.chatbotIcon} onClick={toggleChatbot}>
        <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
          <path d="M20 2H4c-1.1 0-1.99.9-1.99 2L2 22l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM6 9h12v2H6V9zm8 5H6v-2h8v2zm4-6H6V6h12v2z"/>
        </svg>
      </div>

      {/* Chatbot Modal */}
      <div style={styles.chatbotModal}>
        <div style={styles.chatbotHeader}>
          <h3>🤖 Microplastic AI Assistant</h3>
          <button style={styles.closeBtn} onClick={toggleChatbot}>×</button>
        </div>
        
        <div style={styles.chatbotBody}>
          <div style={styles.messagesContainer}>
            {messages.map((message, index) => (
              <div 
                key={index} 
                style={{
                  ...styles.message,
                  ...(message.isUser ? styles.userMessage : styles.aiMessage)
                }}
              >
                <div style={{
                  ...styles.messageBubble,
                  ...(message.isUser ? styles.userBubble : styles.aiBubble)
                }}>
                  {message.text}
                </div>
              </div>
            ))}
            
            {isLoading && (
              <div style={styles.loadingIndicator}>
                <div>🤔</div>
                <span>AI is thinking...</span>
              </div>
            )}
          </div>
          
          <div style={styles.inputContainer}>
            <textarea
              style={styles.messageInput}
              value={currentMessage}
              onChange={(e) => setCurrentMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask me about microplastics, water quality, or data interpretation..."
              disabled={isLoading}
            />
            <button 
              style={styles.sendButton}
              onClick={handleSendMessage}
              disabled={isLoading || currentMessage.trim() === ''}
            >
              Send
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;