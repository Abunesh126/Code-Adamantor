from fastapi import FastAPI, HTTPException, WebSocket, WebSocketDisconnect, Query
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from pydantic import BaseModel
from typing import List, Optional, Dict, Any
import asyncio
import json
import random
from datetime import datetime, timedelta
import uvicorn
import psutil
import time

# Import our custom models and services
from models import (
    MicroplasticReading, 
    DashboardStats, 
    SensorStatus, 
    AnalyticsSummary,
    SystemHealth,
    ChatMessage
)
from services import data_service

app = FastAPI(
    title="Microplastic Monitoring API", 
    version="1.0.0",
    description="Advanced FastAPI backend for microplastic monitoring dashboard"
)

# Enable CORS for React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:5173", "http://127.0.0.1:3000", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Application state
start_time = time.time()
sensor_status = SensorStatus(
    sensor_id="SENSOR_001",
    battery_level=85,
    wifi_connected=True,
    bluetooth_connected=True,
    last_update=datetime.now(),
    location="Marine Research Station A",
    firmware_version="2.1.0"
)

# Root endpoint
@app.get("/")
async def root():
    return {
        "message": "Microplastic Monitoring API",
        "status": "active",
        "version": "1.0.0",
        "uptime_seconds": int(time.time() - start_time),
        "total_readings": len(data_service.readings)
    }

# Dashboard endpoints
@app.get("/api/dashboard/stats", response_model=DashboardStats)
async def get_dashboard_stats():
    """Get current dashboard statistics"""
    try:
        return data_service.get_current_stats()
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))

@app.get("/api/readings", response_model=List[MicroplasticReading])
async def get_readings(
    limit: int = Query(100, ge=1, le=1000),
    hours: int = Query(24, ge=1, le=168)
):
    """Get microplastic readings with optional filtering"""
    return data_service.get_readings(limit=limit, hours=hours)

@app.post("/api/readings", response_model=MicroplasticReading)
async def add_reading(reading: MicroplasticReading):
    """Add a new microplastic reading"""
    return data_service.add_reading(reading)

@app.get("/api/readings/weekly")
async def get_weekly_data():
    """Get aggregated weekly data for charts"""
    weekly_data = data_service.get_weekly_data()
    return {"data": weekly_data}

@app.get("/api/sensor/status", response_model=SensorStatus)
async def get_sensor_status():
    """Get current sensor status"""
    # Simulate some variability
    global sensor_status
    battery_change = random.randint(-1, 1)
    sensor_status.battery_level = max(20, min(100, sensor_status.battery_level + battery_change))
    sensor_status.last_update = datetime.now()
    
    # Simulate occasional connection issues
    if random.random() < 0.02:  # 2% chance
        sensor_status.wifi_connected = not sensor_status.wifi_connected
    
    return sensor_status

@app.put("/api/sensor/status")
async def update_sensor_status(status: SensorStatus):
    """Update sensor status"""
    global sensor_status
    sensor_status = status
    return {"message": "Sensor status updated successfully"}

@app.get("/api/analytics/summary", response_model=AnalyticsSummary)
async def get_analytics_summary():
    """Get analytics summary for the dashboard"""
    try:
        return data_service.get_analytics_summary()
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))

@app.get("/api/analytics/charts")
async def get_chart_data():
    """Get data formatted for different chart types"""
    return data_service.get_chart_data()

# Chat/AI Integration endpoint
@app.post("/api/chat/context")
async def get_chat_context():
    """Get current context for AI chatbot"""
    try:
        stats = data_service.get_current_stats()
        analytics = data_service.get_analytics_summary()
        
        context = {
            "current_reading": stats.current_reading,
            "average_today": stats.average_today,
            "threshold": stats.threshold,
            "percentage": stats.percentage,
            "status": stats.status,
            "trend": stats.trend,
            "total_readings": analytics.total_readings,
            "quality_score": analytics.quality_score,
            "readings_today": stats.readings_today
        }
        return context
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error getting context: {str(e)}")

# Alerts and thresholds
@app.get("/api/alerts/recent")
async def get_recent_alerts():
    """Get recent alerts based on threshold violations"""
    recent_readings = data_service.get_readings(limit=50, hours=24)
    alerts = []
    
    for reading in recent_readings:
        if reading.level > 5.0:
            alerts.append({
                "id": f"alert_{reading.id}_{int(reading.timestamp.timestamp())}",
                "timestamp": reading.timestamp.isoformat(),
                "level": reading.level,
                "message": f"Critical microplastic level detected: {reading.level} mg/L",
                "severity": "critical",
                "acknowledged": False
            })
        elif reading.level > 4.0:
            alerts.append({
                "id": f"alert_{reading.id}_{int(reading.timestamp.timestamp())}",
                "timestamp": reading.timestamp.isoformat(),
                "level": reading.level,
                "message": f"Warning: Elevated microplastic level: {reading.level} mg/L",
                "severity": "warning",
                "acknowledged": False
            })
    
    return {"alerts": alerts[:10]}  # Return last 10 alerts

@app.get("/health", response_model=SystemHealth)
async def health_check():
    """Comprehensive health check endpoint"""
    process = psutil.Process()
    memory_info = process.memory_info()
    
    return SystemHealth(
        status="healthy",
        timestamp=datetime.now(),
        total_readings=len(data_service.readings),
        active_connections=len(manager.active_connections) if 'manager' in globals() else 0,
        uptime_seconds=int(time.time() - start_time),
        memory_usage_mb=round(memory_info.rss / 1024 / 1024, 2),
        cpu_usage_percent=round(process.cpu_percent(), 2)
    )

# WebSocket for real-time updates
class ConnectionManager:
    def __init__(self):
        self.active_connections: List[WebSocket] = []

    async def connect(self, websocket: WebSocket):
        await websocket.accept()
        self.active_connections.append(websocket)
        print(f"Client connected. Total connections: {len(self.active_connections)}")

    def disconnect(self, websocket: WebSocket):
        if websocket in self.active_connections:
            self.active_connections.remove(websocket)
        print(f"Client disconnected. Total connections: {len(self.active_connections)}")

    async def send_personal_message(self, message: str, websocket: WebSocket):
        try:
            await websocket.send_text(message)
        except:
            self.disconnect(websocket)

    async def broadcast(self, message: str):
        disconnected = []
        for connection in self.active_connections:
            try:
                await connection.send_text(message)
            except:
                disconnected.append(connection)
        
        # Clean up disconnected clients
        for connection in disconnected:
            self.disconnect(connection)

manager = ConnectionManager()

@app.websocket("/ws/readings")
async def websocket_endpoint(websocket: WebSocket):
    await manager.connect(websocket)
    try:
        while True:
            # Send real-time updates every 30 seconds
            await asyncio.sleep(30)
            
            # Generate new reading using our service
            new_reading = data_service.generate_realtime_reading()
            
            # Broadcast to all connected clients
            await manager.broadcast(json.dumps({
                "type": "new_reading",
                "data": {
                    "id": new_reading.id,
                    "timestamp": new_reading.timestamp.isoformat(),
                    "level": new_reading.level,
                    "percentage": new_reading.percentage,
                    "temperature": new_reading.temperature,
                    "ph_level": new_reading.ph_level,
                    "conductivity": new_reading.conductivity,
                    "turbidity": new_reading.turbidity
                }
            }))
            
    except WebSocketDisconnect:
        manager.disconnect(websocket)
    except Exception as e:
        print(f"WebSocket error: {e}")
        manager.disconnect(websocket)

# Background task for generating periodic readings
@app.on_event("startup")
async def startup_event():
    """Start background tasks when the application starts"""
    asyncio.create_task(periodic_reading_generator())

async def periodic_reading_generator():
    """Generate new readings periodically"""
    while True:
        try:
            await asyncio.sleep(300)  # Generate new reading every 5 minutes
            new_reading = data_service.generate_realtime_reading()
            
            # Broadcast to WebSocket clients
            if manager.active_connections:
                await manager.broadcast(json.dumps({
                    "type": "periodic_reading",
                    "data": {
                        "timestamp": new_reading.timestamp.isoformat(),
                        "level": new_reading.level,
                        "percentage": new_reading.percentage,
                        "temperature": new_reading.temperature,
                        "ph_level": new_reading.ph_level
                    }
                }))
        except Exception as e:
            print(f"Error in periodic reading generator: {e}")

if __name__ == "__main__":
    print("🌊 Starting Microplastic Monitoring API...")
    print("📊 Dashboard: http://localhost:8000/docs")
    print("🔌 WebSocket: ws://localhost:8000/ws/readings")
    uvicorn.run(app, host="0.0.0.0", port=8000, reload=True)