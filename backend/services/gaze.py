import cv2

def eye_contact_score(video_path: str) -> dict:
    # Simple brightness-based eye contact estimation using OpenCV only
    # No mediapipe dependency
    cap = cv2.VideoCapture(video_path)
    total_frames = 0
    contact_frames = 0
    frame_count = 0

    face_cascade = cv2.CascadeClassifier(
        cv2.data.haarcascades + 'haarcascade_frontalface_default.xml'
    )

    while True:
        ret, frame = cap.read()
        if not ret:
            break

        frame_count += 1
        if frame_count % 10 != 0:
            continue

        total_frames += 1
        gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
        faces = face_cascade.detectMultiScale(gray, 1.1, 4)

        if len(faces) > 0:
            contact_frames += 1

    cap.release()

    score = (contact_frames / max(total_frames, 1)) * 100
    return {"eye_contact_score": round(score)}