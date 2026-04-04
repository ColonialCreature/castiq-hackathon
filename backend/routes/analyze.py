from fastapi import APIRouter, UploadFile, File, Form
from services.speech import extract_audio, transcribe_and_score
from services.gaze import eye_contact_score
from services.emotion import emotion_range_score
from services.feedback import generate_feedback
import shutil, os, uuid

router = APIRouter()

@router.post("/tape")
async def analyze_tape(
    video: UploadFile = File(...),
    actor_id: str = Form(default="unknown")
):
    # Step 1 — Save uploaded video to temp folder
    temp_dir = "temp"
    os.makedirs(temp_dir, exist_ok=True)
    temp_path = f"{temp_dir}/{uuid.uuid4()}.mp4"

    with open(temp_path, "wb") as f:
        shutil.copyfileobj(video.file, f)

    try:
        # Step 2 — Extract audio + pacing score
        audio_path = extract_audio(temp_path)
        speech_result = transcribe_and_score(audio_path)

        # Step 3 — Eye contact score
        gaze_result = eye_contact_score(temp_path)

        # Step 4 — Emotion range score
        emotion_result = emotion_range_score(temp_path)

        # Step 5 — Build scores dict
        scores = {
            "pacing_score": speech_result["pacing_score"],
            "eye_contact_score": gaze_result["eye_contact_score"],
            "emotion_score": emotion_result["emotion_score"],
        }

        # Step 6 — Generate coaching feedback
        feedback = generate_feedback(scores)

        # Step 7 — Calculate overall score
        overall = round(
            (scores["pacing_score"] +
             scores["eye_contact_score"] +
             scores["emotion_score"]) / 3
        )

        return {
            "actor_id": actor_id,
            "pacing_score": scores["pacing_score"],
            "eye_contact_score": scores["eye_contact_score"],
            "emotion_score": scores["emotion_score"],
            "clarity_score": scores["pacing_score"],
            "overall_score": overall,
            "transcript": speech_result.get("transcript", ""),
            "wpm": speech_result.get("wpm", 0),
            "emotions_detected": emotion_result.get("emotions_detected", []),
            "feedback": feedback
        }

    finally:
        # Clean up temp files
        if os.path.exists(temp_path):
            os.remove(temp_path)
        audio_path = temp_path.replace(".mp4", ".wav")
        if os.path.exists(audio_path):
            os.remove(audio_path)