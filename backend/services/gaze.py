import cv2
import mediapipe as mp

def eye_contact_score(video_path: str) -> dict:
    mp_face_mesh = mp.solutions.face_mesh
    face_mesh = mp_face_mesh.FaceMesh(
        max_num_faces=1,
        refine_landmarks=True,
        min_detection_confidence=0.5,
        min_tracking_confidence=0.5
    )

    cap = cv2.VideoCapture(video_path)
    total_frames = 0
    contact_frames = 0
    frame_count = 0

    while True:
        ret, frame = cap.read()
        if not ret:
            break

        frame_count += 1
        if frame_count % 10 != 0:
            continue

        rgb = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
        results = face_mesh.process(rgb)
        total_frames += 1

        if results.multi_face_landmarks:
            landmarks = results.multi_face_landmarks[0].landmark
            left_iris = landmarks[468]
            right_iris = landmarks[473]
            left_eye_center = landmarks[33]
            right_eye_center = landmarks[263]

            left_diff = abs(left_iris.x - left_eye_center.x)
            right_diff = abs(right_iris.x - right_eye_center.x)

            if left_diff < 0.02 and right_diff < 0.02:
                contact_frames += 1

    cap.release()
    face_mesh.close()

    score = (contact_frames / max(total_frames, 1)) * 100
    return {"eye_contact_score": round(score)}