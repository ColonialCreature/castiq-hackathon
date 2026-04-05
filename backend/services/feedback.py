from groq import Groq
import os

client = Groq(api_key=os.getenv("GROQ_API_KEY"))

def generate_feedback(scores: dict) -> str:
    prompt = f"""You are a professional acting coach reviewing a self-tape audition.

The actor received these AI-generated scores:
- Pacing score: {scores.get('pacing_score', 0)}/100
- Eye contact score: {scores.get('eye_contact_score', 0)}/100
- Emotional range score: {scores.get('emotion_score', 0)}/100

Write a 3-paragraph coaching report with:
1. What the actor did well
2. What needs improvement
3. Specific actionable advice for their next take

Keep it professional, encouraging, and specific. Under 200 words."""

    response = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=[{"role": "user", "content": prompt}],
        max_tokens=300
    )
    return response.choices[0].message.content