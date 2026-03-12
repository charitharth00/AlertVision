#!/bin/bash

echo ""
echo "========================================"
echo "   AI Alert Vision - Setup & Run Script"
echo "========================================"
echo ""

# Check if Python is installed
if ! command -v python3 &> /dev/null; then
    echo "[ERROR] Python3 is not installed"
    echo "Please install Python 3.8 or higher"
    exit 1
fi

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "[ERROR] Node.js is not installed"
    echo "Please install Node.js from https://nodejs.org"
    exit 1
fi

echo "[OK] Python and Node.js are installed"
echo ""

# Setup Backend
echo "========================================"
echo "Setting up Backend..."
echo "========================================"
cd backend

if [ ! -d "venv" ]; then
    echo "Creating Python virtual environment..."
    python3 -m venv venv
fi

echo "Activating virtual environment..."
source venv/bin/activate

echo "Installing Python dependencies..."
pip install -r requirements.txt

echo ""
echo "========================================"
echo "Backend setup complete!"
echo "========================================"
echo ""

# Setup Frontend
cd ../frontend
echo "========================================"
echo "Setting up Frontend..."
echo "========================================"

if [ ! -d "node_modules" ]; then
    echo "Installing npm dependencies..."
    npm install
fi

echo ""
echo "========================================"
echo "Setup Complete!"
echo "========================================"
echo ""
echo "To run the application:"
echo ""
echo "1. Open two terminals"
echo ""
echo "Terminal 1 - Backend:"
echo "   cd backend"
echo "   source venv/bin/activate"
echo "   python app.py"
echo ""
echo "Terminal 2 - Frontend:"
echo "   cd frontend"
echo "   npm start"
echo ""
echo "Then visit http://localhost:3000"
echo "Or use the simple interface at http://localhost:5000"
echo ""
