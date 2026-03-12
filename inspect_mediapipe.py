import mediapipe as mp
from mediapipe.tasks.python.vision import face_landmarker

print('mediapipe package:', mp.__file__)
print('face_landmarker module:', face_landmarker.__file__)
print('dir(face_landmarker) contains:', [a for a in dir(face_landmarker) if 'Landmarker' in a or 'Face' in a][:50])
