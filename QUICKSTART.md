# 🚀 Quick Start Guide - AI Alert Vision

## One-Time Setup (Windows)

1. **Open Command Prompt** and navigate to the project:
```bash
cd c:\Users\Dell\aivision
```

2. **Run the setup script**:
```bash
setup.bat
```

This will automatically:
- Check Python and Node.js installation
- Create Python virtual environment
- Install all Python packages
- Install React dependencies

---

## Running the Application

### Method 1: Using Two Terminals (Recommended)

**Terminal 1 - Start Backend:**
```bash
cd c:\Users\Dell\aivision\backend
venv\Scripts\activate.bat
python app.py
```
✓ Backend running at: http://localhost:5000

**Terminal 2 - Start Frontend:**
```bash
cd c:\Users\Dell\aivision\frontend
npm start
```
✓ Frontend opens at: http://localhost:3000

### Method 2: Simple Interface (No React)

Just start the backend:
```bash
cd c:\Users\Dell\aivision\backend
venv\Scripts\activate.bat
python app.py
```

Then open your browser to: http://localhost:5000

---

## Features Overview

🎥 **Real-time Video Stream**
- See yourself on the camera with face detection boxes

👁️ **Drowsiness Detection**
- Eye closure tracking
- Yawn detection
- Alert threshold customizable

📊 **Live Statistics**
- FPS counter
- Confidence scores
- Alert count tracker

🔊 **Audio Alerts**
- Beep sound when drowsiness detected
- Visual alerts on screen

🎨 **Beautiful UI**
- Modern gradient design
- Responsive layout
- Mobile-friendly

---

## What to Expect

1. **First Run**: Camera will request permission
2. **Face Detected**: Green box around your face
3. **Close Eyes**: System detects eye closure
4. **Alert Triggered**: Audio beep + visual alert after ~1 second of closed eyes
5. **Reset**: Click "Reset Alerts" to clear counter

---

## Troubleshooting

### "ModuleNotFoundError" - Python libraries missing
```bash
cd backend
venv\Scripts\activate.bat
pip install -r requirements.txt
```

### "Cannot GET /" - Backend not running
- Make sure backend is running on port 5000
- Check console for errors

### Camera not working
- Check if another app is using the camera
- Try accessing camera through other apps first
- Ensure lighting is adequate

### "npm not found"
- Install Node.js from https://nodejs.org
- Restart terminal after installation

---

## Project Structure

```
aivision/
├── backend/
│   ├── app.py              # Main Flask server
│   ├── requirements.txt    # Python dependencies
│   ├── templates/
│   │   └── index.html     # Simple UI
│   └── venv/              # Virtual environment
│
├── frontend/
│   ├── src/
│   │   ├── App.js         # Main component
│   │   ├── components/    # React components
│   │   └── index.js       # Entry point
│   ├── package.json       # React dependencies
│   └── public/
│
├── README.md              # Full documentation
├── setup.bat              # Windows setup script
├── setup.sh               # Mac/Linux setup script
└── .env.example           # Configuration template
```

---

## Configuration

Edit `backend/app.py` to adjust:

```python
EYE_AR_THRESH = 0.2          # How closed eyes need to be
EYE_AR_CONSEC_FRAMES = 20    # How many frames before alert
YAWN_THRESH = 20             # Yawn sensitivity
```

Lower values = more sensitive detection

---

## Performance Tips

- Close unnecessary applications
- Ensure good lighting
- Keep camera ~40-60cm away
- Update graphics drivers
- Use modern browser (Chrome/Edge recommended)

---

## Common Questions

**Q: Can I use this on multiple faces?**  
A: Currently single-face mode. Multi-face support coming soon.

**Q: Does it work with glasses?**  
A: Yes! Mediapipe works well with glasses.

**Q: Can I adjust sensitivity?**  
A: Yes! Edit the constants in `backend/app.py`

**Q: Is my camera data saved?**  
A: No! All processing happens locally. Nothing is stored or sent to servers.

**Q: What if my laptop is weak?**  
A: Try the simple HTML interface at http://localhost:5000 for lower CPU usage.

---

## Next Steps

1. ✅ Run setup.bat
2. ✅ Start backend and frontend
3. ✅ Open http://localhost:3000
4. ✅ Allow camera access
5. ✅ Test with different lighting/angles
6. ✅ Customize thresholds as needed

---

## Need Help?

Check the main README.md for:
- Detailed architecture explanation
- API endpoint documentation
- Advanced configuration
- Troubleshooting guide
- Future enhancement plans

---

**Happy Detecting! 🚨**

Last Updated: January 2026
