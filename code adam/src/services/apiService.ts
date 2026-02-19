// API service for connecting React frontend to FastAPI backend
import React from 'react';

const API_BASE_URL = 'http://localhost:8000';
const WS_URL = 'ws://localhost:8000/ws/readings';

export interface MicroplasticReading {
  id?: number;
  timestamp: string;
  level: number;
  percentage: number;
  location?: string;
  temperature?: number;
  ph_level?: number;
  conductivity?: number;
  turbidity?: number;
}

export interface DashboardStats {
  current_reading: number;
  average_today: number;
  average_week: number;
  threshold: number;
  percentage: number;
  trend: 'increasing' | 'decreasing' | 'stable';
  status: 'normal' | 'warning' | 'critical';
  readings_today: number;
  last_updated: string;
}

export interface SensorStatus {
  sensor_id: string;
  battery_level: number;
  wifi_connected: boolean;
  bluetooth_connected: boolean;
  last_calibration?: string;
  maintenance_due?: string;
  last_update: string;
  location?: string;
  firmware_version?: string;
}

export interface AnalyticsSummary {
  total_readings: number;
  average_level: number;
  max_level: number;
  min_level: number;
  above_threshold_count: number;
  quality_score: number;
  last_updated: string;
  data_coverage: number;
}

export interface WeeklyDataPoint {
  date: string;
  day: string;
  average: number;
  maximum: number;
  minimum: number;
  readings_count: number;
}

export interface AlertData {
  id: string;
  timestamp: string;
  level: number;
  message: string;
  severity: 'normal' | 'warning' | 'critical';
  acknowledged: boolean;
}

export interface ChatContext {
  current_reading: number;
  average_today: number;
  threshold: number;
  percentage: number;
  status: string;
  trend: string;
  total_readings: number;
  quality_score: number;
  readings_today: number;
}

export interface SystemHealth {
  status: string;
  timestamp: string;
  total_readings: number;
  active_connections: number;
  uptime_seconds: number;
  memory_usage_mb: number;
  cpu_usage_percent: number;
}

export interface ChartData {
  line_chart: Array<{
    time: string;
    level: number;
    percentage: number;
    temperature?: number;
  }>;
  bar_chart: Array<{
    date: string;
    day: string;
    average: number;
    readings: number;
  }>;
  pie_chart: Array<{
    status: string;
    count: number;
    percentage: number;
  }>;
  gauge: {
    value: number;
    percentage: number;
    max_value: number;
    threshold: number;
    status: string;
  };
}

type EventListener = (data?: unknown) => void;

class ApiService {
  private baseUrl: string;

  constructor(baseUrl: string = API_BASE_URL) {
    this.baseUrl = baseUrl;
  }

  private async request<T>(endpoint: string, options?: RequestInit): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`;
    
    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error(`API request failed for ${endpoint}:`, error);
      throw error;
    }
  }

  // Dashboard endpoints
  async getDashboardStats(): Promise<DashboardStats> {
    return this.request<DashboardStats>('/api/dashboard/stats');
  }

  // Readings endpoints
  async getReadings(limit: number = 100, hours: number = 24): Promise<MicroplasticReading[]> {
    return this.request<MicroplasticReading[]>(`/api/readings?limit=${limit}&hours=${hours}`);
  }

  async addReading(reading: MicroplasticReading): Promise<MicroplasticReading> {
    return this.request<MicroplasticReading>('/api/readings', {
      method: 'POST',
      body: JSON.stringify(reading),
    });
  }

  async getWeeklyData(): Promise<{ data: WeeklyDataPoint[] }> {
    return this.request<{ data: WeeklyDataPoint[] }>('/api/readings/weekly');
  }

  // Sensor endpoints
  async getSensorStatus(): Promise<SensorStatus> {
    return this.request<SensorStatus>('/api/sensor/status');
  }

  async updateSensorStatus(status: SensorStatus): Promise<{ message: string }> {
    return this.request<{ message: string }>('/api/sensor/status', {
      method: 'PUT',
      body: JSON.stringify(status),
    });
  }

  // Analytics endpoints
  async getAnalyticsSummary(): Promise<AnalyticsSummary> {
    return this.request<AnalyticsSummary>('/api/analytics/summary');
  }

  async getChartData(): Promise<ChartData> {
    return this.request<ChartData>('/api/analytics/charts');
  }

  // Chat context for AI
  async getChatContext(): Promise<ChatContext> {
    return this.request<ChatContext>('/api/chat/context');
  }

  // Alerts
  async getRecentAlerts(): Promise<{ alerts: AlertData[] }> {
    return this.request<{ alerts: AlertData[] }>('/api/alerts/recent');
  }

  // Health check
  async healthCheck(): Promise<SystemHealth> {
    return this.request<SystemHealth>('/health');
  }
}

// WebSocket service for real-time updates
export class WebSocketService {
  private ws: WebSocket | null = null;
  private url: string;
  private listeners: { [key: string]: EventListener[] } = {};
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 5;
  private reconnectInterval = 5000;

  constructor(url: string = WS_URL) {
    this.url = url;
  }

  connect(): void {
    try {
      this.ws = new WebSocket(this.url);

      this.ws.onopen = () => {
        console.log('🔌 WebSocket connected');
        this.reconnectAttempts = 0;
        this.emit('connected');
      };

      this.ws.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          this.emit('message', data);
          
          // Emit specific events based on message type
          if (data.type) {
            this.emit(data.type, data.data);
          }
        } catch (error) {
          console.error('Error parsing WebSocket message:', error);
        }
      };

      this.ws.onclose = () => {
        console.log('🔌 WebSocket disconnected');
        this.emit('disconnected');
        this.attemptReconnect();
      };

      this.ws.onerror = (error) => {
        console.error('🔌 WebSocket error:', error);
        this.emit('error', error);
      };

    } catch (error) {
      console.error('Failed to create WebSocket connection:', error);
      this.attemptReconnect();
    }
  }

  private attemptReconnect(): void {
    if (this.reconnectAttempts < this.maxReconnectAttempts) {
      this.reconnectAttempts++;
      console.log(`Attempting to reconnect... (${this.reconnectAttempts}/${this.maxReconnectAttempts})`);
      
      setTimeout(() => {
        this.connect();
      }, this.reconnectInterval);
    } else {
      console.error('Max reconnection attempts reached');
      this.emit('max_reconnect_attempts_reached');
    }
  }

  disconnect(): void {
    if (this.ws) {
      this.ws.close();
      this.ws = null;
    }
  }

  on(event: string, callback: EventListener): void {
    if (!this.listeners[event]) {
      this.listeners[event] = [];
    }
    this.listeners[event].push(callback);
  }

  off(event: string, callback: EventListener): void {
    if (this.listeners[event]) {
      this.listeners[event] = this.listeners[event].filter(cb => cb !== callback);
    }
  }

  private emit(event: string, data?: unknown): void {
    if (this.listeners[event]) {
      this.listeners[event].forEach(callback => callback(data));
    }
  }

  send(message: Record<string, unknown>): void {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify(message));
    } else {
      console.warn('WebSocket is not connected');
    }
  }

  getReadyState(): number | null {
    return this.ws ? this.ws.readyState : null;
  }
}

// Export singleton instances
export const apiService = new ApiService();
export const wsService = new WebSocketService();

// React hooks for easy integration
export function useWebSocket() {
  const [connected, setConnected] = React.useState(false);
  const [lastMessage, setLastMessage] = React.useState<Record<string, unknown> | null>(null);

  React.useEffect(() => {
    const handleConnect = () => setConnected(true);
    const handleDisconnect = () => setConnected(false);
    const handleMessage = (data: unknown) => setLastMessage(data as Record<string, unknown>);

    wsService.on('connected', handleConnect);
    wsService.on('disconnected', handleDisconnect);
    wsService.on('message', handleMessage);

    // Connect if not already connected
    if (wsService.getReadyState() !== WebSocket.OPEN) {
      wsService.connect();
    }

    return () => {
      wsService.off('connected', handleConnect);
      wsService.off('disconnected', handleDisconnect);
      wsService.off('message', handleMessage);
    };
  }, []);

  return { connected, lastMessage, wsService };
}

// API hook for data fetching
export function useApiData<T>(
  endpoint: keyof ApiService,
  params: unknown[] = []
) {
  const [data, setData] = React.useState<T | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<Error | null>(null);

  const paramsString = React.useMemo(() => JSON.stringify(params), [params]);

  React.useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const method = apiService[endpoint] as (...args: unknown[]) => Promise<T>;
        const result = params.length > 0 ? await method(...params) : await method();
        
        setData(result);
      } catch (err) {
        setError(err as Error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [endpoint, params, paramsString]);

  const refetch = React.useCallback(() => {
    setLoading(true);
  }, []);

  return { data, loading, error, refetch };
}

export default apiService;