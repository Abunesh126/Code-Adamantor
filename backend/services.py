from typing import List, Dict, Any, Optional
from datetime import datetime, timedelta
import random
import json
from models import MicroplasticReading, DashboardStats, AnalyticsSummary, WeeklyData

class DataService:
    """Service class for handling data operations"""
    
    def __init__(self):
        self.readings: List[MicroplasticReading] = []
        self.initialize_sample_data()
    
    def initialize_sample_data(self):
        """Initialize with sample microplastic readings"""
        now = datetime.now()
        
        # Generate 7 days of hourly readings
        for i in range(168):
            timestamp = now - timedelta(hours=i)
            
            # Simulate realistic microplastic variations
            base_level = 3.5
            seasonal_factor = 1 + 0.3 * random.sin(i * 0.1)  # Seasonal variation
            noise = random.uniform(-0.5, 0.5)
            
            level = max(0.1, base_level * seasonal_factor + noise)
            percentage = min(100, max(0, (level / 6.0) * 100 + random.uniform(-5, 5)))
            
            reading = MicroplasticReading(
                id=i,
                timestamp=timestamp,
                level=round(level, 1),
                percentage=round(percentage, 1),
                location="Main Sensor",
                temperature=round(random.uniform(18.0, 25.0), 1),
                ph_level=round(random.uniform(6.5, 8.5), 1),
                conductivity=round(random.uniform(200, 800), 0),
                turbidity=round(random.uniform(0.5, 5.0), 1)
            )
            self.readings.append(reading)
        
        # Sort by timestamp (newest first)
        self.readings.sort(key=lambda x: x.timestamp, reverse=True)
    
    def get_current_stats(self) -> DashboardStats:
        """Calculate current dashboard statistics"""
        if not self.readings:
            raise ValueError("No readings available")
        
        current = self.readings[0]
        now = datetime.now()
        
        # Today's readings
        today_start = now.replace(hour=0, minute=0, second=0, microsecond=0)
        today_readings = [r for r in self.readings if r.timestamp >= today_start]
        
        # This week's readings
        week_start = now - timedelta(days=7)
        week_readings = [r for r in self.readings if r.timestamp >= week_start]
        
        # Calculate averages
        avg_today = sum(r.level for r in today_readings) / len(today_readings) if today_readings else current.level
        avg_week = sum(r.level for r in week_readings) / len(week_readings) if week_readings else current.level
        
        # Determine trend
        if len(self.readings) >= 5:
            recent = sum(r.level for r in self.readings[:3]) / 3
            older = sum(r.level for r in self.readings[3:6]) / 3
            if recent > older + 0.2:
                trend = "increasing"
            elif recent < older - 0.2:
                trend = "decreasing"
            else:
                trend = "stable"
        else:
            trend = "stable"
        
        # Determine status
        if current.level > 5.0:
            status = "critical"
        elif current.level > 4.0:
            status = "warning"
        else:
            status = "normal"
        
        return DashboardStats(
            current_reading=current.level,
            average_today=round(avg_today, 1),
            average_week=round(avg_week, 1),
            threshold=5.0,
            percentage=current.percentage,
            trend=trend,
            status=status,
            readings_today=len(today_readings),
            last_updated=current.timestamp
        )
    
    def get_readings(self, limit: int = 100, hours: int = 24) -> List[MicroplasticReading]:
        """Get filtered readings"""
        cutoff_time = datetime.now() - timedelta(hours=hours)
        filtered = [r for r in self.readings if r.timestamp >= cutoff_time]
        return filtered[:limit]
    
    def add_reading(self, reading: MicroplasticReading) -> MicroplasticReading:
        """Add a new reading"""
        reading.id = len(self.readings)
        self.readings.insert(0, reading)
        
        # Keep only last 1000 readings
        if len(self.readings) > 1000:
            self.readings = self.readings[:1000]
        
        return reading
    
    def get_weekly_data(self) -> List[WeeklyData]:
        """Get aggregated weekly data"""
        now = datetime.now()
        weekly_data = []
        
        for i in range(7):
            day = now - timedelta(days=i)
            day_start = day.replace(hour=0, minute=0, second=0, microsecond=0)
            day_end = day_start + timedelta(days=1)
            
            day_readings = [
                r for r in self.readings 
                if day_start <= r.timestamp < day_end
            ]
            
            if day_readings:
                levels = [r.level for r in day_readings]
                weekly_data.append(WeeklyData(
                    date=day.strftime("%Y-%m-%d"),
                    day=day.strftime("%a"),
                    average=round(sum(levels) / len(levels), 1),
                    maximum=round(max(levels), 1),
                    minimum=round(min(levels), 1),
                    readings_count=len(day_readings)
                ))
            else:
                weekly_data.append(WeeklyData(
                    date=day.strftime("%Y-%m-%d"),
                    day=day.strftime("%a"),
                    average=0,
                    maximum=0,
                    minimum=0,
                    readings_count=0
                ))
        
        return list(reversed(weekly_data))
    
    def get_analytics_summary(self) -> AnalyticsSummary:
        """Get analytics summary"""
        if not self.readings:
            raise ValueError("No readings available")
        
        # Use last 24 hours of data
        recent_readings = self.get_readings(limit=100, hours=24)
        levels = [r.level for r in recent_readings]
        
        expected_readings = 24  # Expecting hourly readings
        coverage = (len(recent_readings) / expected_readings) * 100
        
        return AnalyticsSummary(
            total_readings=len(self.readings),
            average_level=round(sum(levels) / len(levels), 2),
            max_level=round(max(levels), 2),
            min_level=round(min(levels), 2),
            above_threshold_count=len([l for l in levels if l > 5.0]),
            quality_score=round(max(0, 100 - (sum(levels) / len(levels) * 15)), 1),
            last_updated=self.readings[0].timestamp,
            data_coverage=round(min(100, coverage), 1)
        )
    
    def get_chart_data(self) -> Dict[str, Any]:
        """Get formatted data for charts"""
        recent_readings = self.readings[:48]  # Last 48 readings
        
        # Line chart data (time series)
        line_data = [
            {
                "time": r.timestamp.strftime("%H:%M"),
                "level": r.level,
                "percentage": r.percentage,
                "temperature": r.temperature
            }
            for r in reversed(recent_readings)
        ]
        
        # Bar chart data (daily averages)
        daily_data = {}
        for r in self.readings[:168]:  # Last week
            day = r.timestamp.strftime("%Y-%m-%d")
            if day not in daily_data:
                daily_data[day] = []
            daily_data[day].append(r.level)
        
        bar_data = [
            {
                "date": day,
                "day": datetime.strptime(day, "%Y-%m-%d").strftime("%a"),
                "average": round(sum(levels) / len(levels), 1),
                "readings": len(levels)
            }
            for day, levels in sorted(daily_data.items())
        ]
        
        # Status distribution (pie chart)
        status_counts = {"normal": 0, "warning": 0, "critical": 0}
        for r in recent_readings:
            if r.level <= 3.0:
                status_counts["normal"] += 1
            elif r.level <= 5.0:
                status_counts["warning"] += 1
            else:
                status_counts["critical"] += 1
        
        pie_data = [
            {
                "status": status,
                "count": count,
                "percentage": round(count/len(recent_readings)*100, 1) if recent_readings else 0
            }
            for status, count in status_counts.items()
        ]
        
        # Gauge data
        current_reading = recent_readings[0] if recent_readings else None
        gauge_data = {
            "value": current_reading.level if current_reading else 0,
            "percentage": current_reading.percentage if current_reading else 0,
            "max_value": 6.0,
            "threshold": 5.0,
            "status": "critical" if current_reading and current_reading.level > 5.0 else "warning" if current_reading and current_reading.level > 4.0 else "normal"
        }
        
        return {
            "line_chart": line_data,
            "bar_chart": bar_data[-7:],  # Last 7 days
            "pie_chart": pie_data,
            "gauge": gauge_data
        }
    
    def generate_realtime_reading(self) -> MicroplasticReading:
        """Generate a new reading for real-time updates"""
        now = datetime.now()
        
        # Base the new reading on recent trends
        if self.readings:
            recent_avg = sum(r.level for r in self.readings[:3]) / 3
            # Add small random variation
            new_level = max(0.1, recent_avg + random.uniform(-0.3, 0.3))
        else:
            new_level = random.uniform(2.0, 4.0)
        
        new_percentage = min(100, max(0, (new_level / 6.0) * 100 + random.uniform(-3, 3)))
        
        reading = MicroplasticReading(
            timestamp=now,
            level=round(new_level, 1),
            percentage=round(new_percentage, 1),
            temperature=round(random.uniform(18.0, 25.0), 1),
            ph_level=round(random.uniform(6.5, 8.5), 1),
            conductivity=round(random.uniform(200, 800), 0),
            turbidity=round(random.uniform(0.5, 5.0), 1)
        )
        
        return self.add_reading(reading)

# Global instance
data_service = DataService()