import whisper
import subprocess
import shutil
import os

def get_ffmpeg():
    ffmpeg = shutil.which("ffmpeg")
    if ffmpeg:
        return ffmpeg
    # Windows fallback paths
    common_paths = [
        r"C:\ffmpeg\bin\ffmpeg.exe",
        r"C:\Program Files\ffmpeg\bin\ffmpeg.exe",
    ]
    for path in common_paths:
        if os.path.exists(path):
            return path
    # Last resort — just use name and hope it's in PATH
    return "ffmpeg"

def extract_audio(video_path: str) -> str:
    audio_path = video_path.replace(".mp4", ".wav")
    ffmpeg = get_ffmpeg()
    subprocess.run([
        ffmpeg, "-i", video_path,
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