# 🚨 AI Alert Vision - Drowsiness Detection System

A real-time AI-powered application that detects human faces and identifies drowsiness signals including eye closure and yawning. Perfect for driver safety, workplace monitoring, and personal wellness.

## Features

✨ **Real-time Face Detection** - Uses MediaPipe for accurate face tracking  
🔴 **Drowsiness Detection** - Eye aspect ratio calculation to detect closed eyes  
😴 **Yawn Detection** - Identifies yawning as a drowsiness indicator  
🔊 **Audio Alerts** - Immediate notifications when drowsiness is detected  
📊 **Live Statistics** - FPS, confidence scores, and alert counts  
🎨 **Modern UI** - Beautiful, responsive interface  
📱 **Mobile Responsive** - Works on desktop and mobile devices  

## System Architecture

```
AI Alert Vision
├── Backend (Python/Flask)
│   ├── Face Detection (MediaPipe)
│   ├── Drowsiness Logic (Eye AR)
│   ├── Video Stream (OpenCV)
│   └── REST API
│
└── Frontend (React)
    ├── Video Display
    ├── Real-time Stats
    ├── Alert Notifications
    └── Control Panel
```

## Requirements

### Backend
- Python 3.8+
- OpenCV
- MediaPipe
- Flask
- Flask-CORS
- NumPy
- SciPy

### Frontend
- Node.js 14+
- React 18+
- npm or yarn

### Hardware
- Webcam/Camera
- Modern web browser
- 4GB+ RAM recommended

## Installation

### 1. Clone or Extract the Project
```bash
cd aivision
```

### 2. Backend Setup

```bash
cd backend

# Create virtual environment (optional but recommended)
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt
```

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install
```

## Running the Application

### Start Backend Server

```bash
cd backend

# Make sure virtual environment is activated (if using one)
python app.py
```

The backend will start at `http://localhost:5000`

### Start Frontend (in another terminal)

```bash
cd frontend

# Start React development server
npm start
```

The frontend will open at `http://localhost:3000`

### Using the Simple Frontend

You can also use the built-in HTML/CSS frontend without React:
- Simply access `http://localhost:5000` in your browser after starting the backend

## How It Works

### Face Detection
- Uses MediaPipe's FaceDetection model for real-time face detection
- Returns bounding boxes and confidence scores
- Processes faces at high FPS

### Drowsiness Detection
- **Eye Aspect Ratio (EAR)**: Calculates the ratio between vertical and horizontal eye distances
- **Threshold**: If EAR drops below 0.2 for 20+ consecutive frames, drowsiness is detected
- **Yawning**: Monitors mouth aspect ratio to detect yawning

### Alert System
- Triggers when drowsiness is detected
- Produces audio beep notification
- Displays visual alert on screen
- Increments alert counter
- Can be reset manually

## Configuration

### Drowsiness Detection Parameters (in `app.py`)

```python
EYE_AR_THRESH = 0.2          # Eye aspect ratio threshold
EYE_AR_CONSEC_FRAMES = 20    # Frames before triggering alert
YAWN_THRESH = 20             # Yawn detection threshold
```

Adjust these values based on your testing and requirements.

## API Endpoints

### GET `/video_feed`
- Returns streaming video with face and drowsiness detection overlays
- MIME type: `multipart/x-mixed-replace`

### GET `/stats`
- Returns current detection statistics
- Response:
```json
{
  "face_detected": true,
  "drowsiness_detected": false,
  "alert_count": 5,
  "fps": 25.5,
  "confidence": 95.2
}
```

### POST `/reset_alerts`
- Resets the alert counter
- Response:
```json
{
  "status": "success",
  "message": "Alerts reset"
}
```

## Troubleshooting

### Webcam Not Working
- Check if your webcam is properly connected
- Verify no other application is using the webcam
- Try accessing camera through other apps first

### Face Not Detected
- Ensure adequate lighting
- Keep face fully visible in frame
- Move closer to camera (30-60cm distance)
- Check camera angle

### Performance Issues
- Reduce video resolution (currently 640x480)
- Close other applications
- Update graphics drivers
- Check CPU/GPU usage

### CORS Errors in Frontend
- Ensure backend is running on port 5000
- Frontend proxy is configured in `package.json`

## Performance Optimization

- Adjust model selection in MediaPipe (0 = lite, 1 = full)
- Resize input frames for faster processing
- Reduce FPS cap if needed
- Use GPU acceleration if available

## Safety Warnings

⚠️ **Disclaimer**: This system is designed as an alert/reminder tool. It should NOT be relied upon as the sole safety mechanism for critical applications like driving. Always maintain personal responsibility for safety.

## Future Enhancements

- [ ] Multi-face detection support
- [ ] Cloud storage for alert logs
- [ ] Mobile app (native iOS/Android)
- [ ] Email/SMS notifications
- [ ] Browser history analysis
- [ ] Machine learning model training
- [ ] Support for glasses/sunglasses
- [ ] Night vision support

## Contributing

Feel free to fork this project and submit pull requests for improvements!

## License

MIT License - Feel free to use this project for personal or commercial purposes.

## Support

For issues or questions:
1. Check the troubleshooting section
2. Review console logs in browser/terminal
3. Create an issue with detailed information

## Author

Built with ❤️ for safer, more alert humans

---

**Last Updated**: January 2026  
**Version**: 1.0.0
