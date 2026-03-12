import cv2
import numpy as np
import mediapipe as mp
from flask import Flask, render_template, Response, jsonify
from flask_cors import CORS
import threading
from scipy.spatial import distance as dist
from collections import deque
from datetime import datetime

app = Flask(__name__)
CORS(app)

# Initialize MediaPipe
mp_face_detection = mp.solutions.face_detection
mp_drawing = mp.solutions.drawing_utils
mp_mesh = mp.solutions.face_mesh

# Global variables
camera = cv2.VideoCapture(0)
drowsiness_alert = False
alert_count = 0
eye_closure_frames = 0
detection_stats = {
    "face_detected": False,
    "drowsiness_detected": False,
    "alert_count": 0,
    "fps": 0,
    "confidence": 0
}

# Constants for drowsiness detection
EYE_AR_THRESH = 0.2  # Eye aspect ratio threshold
EYE_AR_CONSEC_FRAMES = 20  # Number of consecutive frames before triggering alert
YAWN_THRESH = 20  # Yawn threshold

class DrowsinessDetector:
    def __init__(self):
        self.face_detector = mp_face_detection.FaceDetection(
            model_selection=1, min_detection_confidence=0.5)
        self.mesh_detector = mp_mesh.FaceMesh(
            max_num_faces=1, min_detection_confidence=0.5)
        self.eye_closure_counter = 0
        self.yawn_counter = 0
        self.alert_triggered = False
        self.frame_count = 0
        self.fps_queue = deque(maxlen=30)
        
    def eye_aspect_ratio(self, eye_points):
        """Calculate eye aspect ratio"""
        if len(eye_points) < 6:
            return 0
        # Euclidean distance between the vertical eye landmarks
        A = dist.euclidean(eye_points[1], eye_points[5])
        B = dist.euclidean(eye_points[2], eye_points[4])
        # Euclidean distance between horizontal eye landmarks
        C = dist.euclidean(eye_points[0], eye_points[3])
        eye_ar = (A + B) / (2.0 * C)
        return eye_ar
    
    def mouth_aspect_ratio(self, mouth_points):
        """Calculate mouth aspect ratio for yawn detection"""
        if len(mouth_points) < 20:
            return 0
        A = dist.euclidean(mouth_points[13], mouth_points[14])
        B = dist.euclidean(mouth_points[15], mouth_points[16])
        C = dist.euclidean(mouth_points[12], mouth_points[16])
        mouth_ar = (A + B) / (2.0 * C)
        return mouth_ar
    
    def detect(self, frame):
        global drowsiness_alert, alert_count, eye_closure_frames, detection_stats
        
        h, w, c = frame.shape
        rgb_frame = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
        
        # Face detection
        face_results = self.face_detector.process(rgb_frame)
        
        if face_results.detections:
            for detection in face_results.detections:
                # Get face bounding box
                bbox = detection.location_data.relative_bounding_box
                x_min = int(bbox.xmin * w)
                y_min = int(bbox.ymin * h)
                x_max = int((bbox.xmin + bbox.width) * w)
                y_max = int((bbox.ymin + bbox.height) * h)
                
                # Ensure coordinates are within bounds
                x_min, y_min = max(0, x_min), max(0, y_min)
                x_max, y_max = min(w, x_max), min(h, y_max)
                
                # Draw face detection box
                cv2.rectangle(frame, (x_min, y_min), (x_max, y_max), (0, 255, 0), 2)
                
                detection_stats["face_detected"] = True
                detection_stats["confidence"] = round(detection.score[0] * 100, 2)
                
                # Mesh detection for eye and mouth landmarks
                mesh_results = self.mesh_detector.process(rgb_frame)
                
                if mesh_results.multi_face_landmarks:
                    for face_landmarks in mesh_results.multi_face_landmarks:
                        # Extract eye landmarks (left eye: 33-133, right eye: 362-263)
                        left_eye_indices = [33, 160, 158, 133, 153, 144]
                        right_eye_indices = [362, 385, 387, 263, 373, 380]
                        mouth_indices = [61, 185, 40, 39, 37, 0, 267, 269, 270, 409, 415, 310, 311, 17, 84, 181, 91, 146]
                        
                        left_eye = np.array([[face_landmarks.landmark[idx].x * w, 
                                             face_landmarks.landmark[idx].y * h] 
                                            for idx in left_eye_indices])
                        right_eye = np.array([[face_landmarks.landmark[idx].x * w, 
                                              face_landmarks.landmark[idx].y * h] 
                                             for idx in right_eye_indices])
                        
                        # Calculate eye aspect ratios
                        left_ear = self.eye_aspect_ratio(left_eye)
                        right_ear = self.eye_aspect_ratio(right_eye)
                        ear = (left_ear + right_ear) / 2.0
                        
                        # Check for drowsiness
                        if ear < EYE_AR_THRESH:
                            eye_closure_frames += 1
                            if eye_closure_frames >= EYE_AR_CONSEC_FRAMES:
                                drowsiness_alert = True
                                alert_count += 1
                                # Draw alert
                                cv2.putText(frame, "DROWSINESS ALERT!", (10, 30),
                                          cv2.FONT_HERSHEY_SIMPLEX, 1.2, (0, 0, 255), 3)
                        else:
                            eye_closure_frames = 0
                            drowsiness_alert = False
                        
                        # Draw eyes
                        cv2.polylines(frame, [left_eye.astype(np.int32)], True, (255, 0, 0), 1)
                        cv2.polylines(frame, [right_eye.astype(np.int32)], True, (255, 0, 0), 1)
                        
                        # Yawn detection
                        mouth = np.array([[face_landmarks.landmark[idx].x * w, 
                                          face_landmarks.landmark[idx].y * h] 
                                         for idx in mouth_indices])
                        mouth_ar = self.mouth_aspect_ratio(mouth)
                        
                        if mouth_ar > YAWN_THRESH:
                            cv2.putText(frame, "YAWNING DETECTED!", (10, 80),
                                      cv2.FONT_HERSHEY_SIMPLEX, 1, (0, 165, 255), 2)
        else:
            detection_stats["face_detected"] = False
            drowsiness_alert = False
        
        # Draw stats
        status = "ALERT!" if drowsiness_alert else "Normal"
        status_color = (0, 0, 255) if drowsiness_alert else (0, 255, 0)
        cv2.putText(frame, f"Status: {status}", (10, h - 30),
                   cv2.FONT_HERSHEY_SIMPLEX, 0.7, status_color, 2)
        cv2.putText(frame, f"Alerts: {alert_count}", (10, h - 10),
                   cv2.FONT_HERSHEY_SIMPLEX, 0.7, (255, 255, 255), 2)
        
        detection_stats["drowsiness_detected"] = drowsiness_alert
        detection_stats["alert_count"] = alert_count
        
        return frame

detector = DrowsinessDetector()

def generate_frames():
    frame_count = 0
    start_time = cv2.getTickCount()
    
    while True:
        success, frame = camera.read()
        if not success:
            break
        
        # Resize for processing
        frame = cv2.resize(frame, (640, 480))
        
        # Process frame
        frame = detector.detect(frame)
        
        # Calculate FPS
        frame_count += 1
        if frame_count % 30 == 0:
            elapsed_time = (cv2.getTickCount() - start_time) / cv2.getTickFrequency()
            fps = 30 / elapsed_time
            detection_stats["fps"] = round(fps, 2)
            start_time = cv2.getTickCount()
        
        # Encode frame
        ret, buffer = cv2.imencode('.jpg', frame)
        frame_bytes = buffer.tobytes()
        
        yield (b'--frame\r\n'
               b'Content-Type: image/jpeg\r\n\r\n' + frame_bytes + b'\r\n')

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/video_feed')
def video_feed():
    return Response(generate_frames(), mimetype='multipart/x-mixed-replace; boundary=frame')

@app.route('/stats')
def get_stats():
    return jsonify(detection_stats)

@app.route('/reset_alerts', methods=['POST'])
def reset_alerts():
    
    global alert_count, drowsiness_alert
    alert_count = 0
    drowsiness_alert = False
    detection_stats["alert_count"] = 0
    return jsonify({"status": "success", "message": "Alerts reset"})

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
