# Microplastic Monitoring Backend

A FastAPI-based backend service for the microplastic monitoring dashboard.

## Features

- **RESTful API** for microplastic data management
- **Real-time WebSocket** connections for live updates
- **CORS enabled** for React frontend integration
- **Pydantic models** for data validation
- **Analytics endpoints** for dashboard statistics
- **Sensor status monitoring**
- **Chart data formatting**

## API Endpoints

### Dashboard
- `GET /api/dashboard/stats` - Get current dashboard statistics
- `GET /health` - Health check endpoint

### Readings
- `GET /api/readings` - Get microplastic readings with filtering
- `POST /api/readings` - Add new reading
- `GET /api/readings/weekly` - Get weekly aggregated data

### Analytics
- `GET /api/analytics/summary` - Get analytics summary
- `GET /api/analytics/charts` - Get formatted chart data

### Sensor
- `GET /api/sensor/status` - Get sensor status
- `PUT /api/sensor/status` - Update sensor status

### WebSocket
- `WS /ws/readings` - Real-time reading updates

## Installation

1. Create virtual environment:
```bash
python -m venv venv
```

2. Activate virtual environment:
```bash
# Windows
venv\Scripts\activate
# macOS/Linux
source venv/bin/activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Run the server:
```bash
python main.py
```

The API will be available at `http://localhost:8000`
API documentation at `http://localhost:8000/docs`

## Development

### Auto-reload mode:
```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

### API Documentation
- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

## Data Models

### MicroplasticReading
- `timestamp`: Reading timestamp
- `level`: Microplastic level in mg/L
- `percentage`: Percentage reading
- `location`: Sensor location (optional)
- `temperature`: Water temperature (optional)
- `ph_level`: pH level (optional)

### DashboardStats
- `current_reading`: Current microplastic level
- `average_today`: Today's average reading
- `threshold`: Alert threshold
- `percentage`: Current percentage
- `trend`: Data trend (increasing/decreasing/stable)
- `status`: Current status (normal/warning/critical)

## WebSocket Integration

Connect to `/ws/readings` for real-time updates:
```javascript
const ws = new WebSocket('ws://localhost:8000/ws/readings');
ws.onmessage = (event) => {
    const data = JSON.parse(event.data);
    console.log('New reading:', data);
};
```

## Production Deployment

For production, consider:
- Using a proper database (PostgreSQL, MongoDB)
- Adding authentication/authorization
- Implementing rate limiting
- Using environment variables for configuration
- Setting up proper logging
- Adding monitoring and health checks