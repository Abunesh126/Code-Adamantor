from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime
from enum import Enum

class StatusEnum(str, Enum):
    NORMAL = "normal"
    WARNING = "warning"
    CRITICAL = "critical"

class TrendEnum(str, Enum):
    INCREASING = "increasing"
    DECREASING = "decreasing"
    STABLE = "stable"

class MicroplasticReading(BaseModel):
    id: Optional[int] = None
    timestamp: datetime
    level: float  # mg/L
    percentage: float  # 0-100
    location: str = "Main Sensor"
    temperature: Optional[float] = None  # Celsius
    ph_level: Optional[float] = None  # pH scale
    conductivity: Optional[float] = None  # μS/cm
    turbidity: Optional[float] = None  # NTU

    class Config:
        json_encoders = {
            datetime: lambda v: v.isoformat()
        }

class SensorStatus(BaseModel):
    sensor_id: str = "SENSOR_001"
    battery_level: int  # 0-100
    wifi_connected: bool
    bluetooth_connected: bool
    last_calibration: Optional[datetime] = None
    maintenance_due: Optional[datetime] = None
    last_update: datetime
    location: Optional[str] = None
    firmware_version: Optional[str] = "1.0.0"

class DashboardStats(BaseModel):
    current_reading: float
    average_today: float
    average_week: float
    threshold: float
    percentage: float
    trend: TrendEnum
    status: StatusEnum
    readings_today: int
    last_updated: datetime

class AlertConfig(BaseModel):
    threshold_warning: float = 4.0
    threshold_critical: float = 5.0
    email_notifications: bool = True
    sms_notifications: bool = False
    notification_emails: List[str] = []

class ChatMessage(BaseModel):
    id: Optional[int] = None
    message: str
    response: Optional[str] = None
    timestamp: datetime
    user_id: Optional[str] = None
    session_id: Optional[str] = None

class WeeklyData(BaseModel):
    date: str
    day: str
    average: float
    maximum: float
    minimum: float
    readings_count: int

class ChartDataPoint(BaseModel):
    time: str
    level: float
    percentage: float
    temperature: Optional[float] = None

class AnalyticsSummary(BaseModel):
    total_readings: int
    average_level: float
    max_level: float
    min_level: float
    above_threshold_count: int
    quality_score: float
    last_updated: datetime
    data_coverage: float  # percentage of expected readings

class SystemHealth(BaseModel):
    status: str
    timestamp: datetime
    total_readings: int
    active_connections: int
    uptime_seconds: int
    memory_usage_mb: float
    cpu_usage_percent: float

class ReadingQuery(BaseModel):
    limit: Optional[int] = 100
    hours: Optional[int] = 24
    location: Optional[str] = None
    min_level: Optional[float] = None
    max_level: Optional[float] = None
    start_date: Optional[datetime] = None
    end_date: Optional[datetime] = None