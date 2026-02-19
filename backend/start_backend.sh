#!/bin/bash
echo "🌊 Microplastic Monitoring API Startup Script"
echo "================================================"

# Check if virtual environment exists
if [ ! -d "venv" ]; then
    echo "Creating virtual environment..."
    python3 -m venv venv
fi

# Activate virtual environment
echo "Activating virtual environment..."
source venv/bin/activate

# Install requirements
echo "Installing dependencies..."
pip install -r requirements.txt

# Start the FastAPI server
echo "Starting FastAPI server..."
echo "Dashboard available at: http://localhost:8000/docs"
echo "API available at: http://localhost:8000"
echo "WebSocket available at: ws://localhost:8000/ws/readings"
echo

python main.py