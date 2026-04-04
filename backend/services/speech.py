import whisper
import subprocess
import os

def extract_audio(video_path: str) -> str:
    audio_path = video_path.replace(".mp4", ".wav")
    subprocess.run([
        "ffmpeg", "-i", video_path,
        "-q:a", "0", "-map", "a",
        audio_path, "-y"
    ], capture_output=True)
    return audio_path


def transcribe_and_score(audio_path: str) -> dict:
    model = whisper.load_model("base")
    result = model.transcribe(audio_path)

    text = result["text"]
    words = len(text.split())
    segments = result.get("segments", [])
    duration = segments[-1]["end"] if segments else 1

    wpm = (words / duration) * 60
    # Ideal acting pace is 120-160 WPM
    score = max(0, min(100, 100 - abs(wpm - 140) * 1.5))

    return {
        "transcript": text,
        "wpm": round(wpm),
        "pacing_score": round(score)
    }