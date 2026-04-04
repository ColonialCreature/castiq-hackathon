from deepface import DeepFace
import cv2

def emotion_range_score(video_path: str) -> dict:
    cap = cv2.VideoCapture(video_path)
    emotions_seen = set()
    frame_count = 0

    while True:
        ret, frame = cap.read()
        if not ret:
            break

        frame_count += 1
        if frame_count % 30 != 0:
            continue

        try:
            result = DeepFace.analyze(
                frame,
                actions=["emotion"],
                enforce_detection=False,
                silent=True
            )
            dominant = result[0]["dominant_emotion"]
            emotions_seen.add(dominant)
        except Exception:
            continue

    cap.release()

    score = min(100, (len(emotions_seen) / 7) * 100)
    return {
        "emotion_score": round(score),
        "emotions_detected": list(emotions_seen)
    }