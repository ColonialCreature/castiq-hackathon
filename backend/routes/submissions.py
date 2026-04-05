from fastapi import APIRouter, Query
from pydantic import BaseModel
from typing import Optional
from supabase import create_client
from dotenv import load_dotenv
import os, uuid, resend

load_dotenv()

router = APIRouter()
supabase = create_client(os.getenv("SUPABASE_URL"), os.getenv("SUPABASE_KEY"))
resend.api_key = os.getenv("RESEND_API_KEY")

class SubmissionCreate(BaseModel):
    actor_id: str
    role_id: str
    tape_url: Optional[str] = ""

class StatusUpdate(BaseModel):
    status: str
    actor_email: Optional[str] = None
    actor_name: Optional[str] = None
    role_title: Optional[str] = None

@router.get("/")
def get_submissions(director_email: Optional[str] = Query(default=None)):
    if director_email:
        # Fetch only roles created by this director
        roles_res = (
            supabase.table("roles")
            .select("id")
            .eq("created_by_email", director_email.strip().lower())
            .execute()
        )

        role_ids = [role["id"] for role in (roles_res.data or [])]

        if not role_ids:
            return {"submissions": []}

        # Fetch only submissions for those roles
        res = (
            supabase.table("submissions")
            .select("*")
            .in_("role_id", role_ids)
            .order("ai_score", desc=True)
            .execute()
        )
        return {"submissions": res.data}

    # No filter — return all submissions
    res = supabase.table("submissions").select("*").order("ai_score", desc=True).execute()
    return {"submissions": res.data}

@router.post("/", status_code=201)
def create_submission(sub: SubmissionCreate):
    payload = {"id": str(uuid.uuid4()), **sub.dict(), "status": "pending"}
    res = supabase.table("submissions").insert(payload).execute()
    return {"message": "Submission created", "submission": res.data[0]}

@router.patch("/{submission_id}")
def update_status(submission_id: str, update: StatusUpdate):
    res = supabase.table("submissions").update(
        {"status": update.status}).eq("id", submission_id).execute()

    # Send email if shortlisted
    if update.status == "shortlisted" and update.actor_email:
        try:
            resend.Emails.send({
                "from": "CastIQ <onboarding@resend.dev>",
                "to": [update.actor_email],
                "subject": "Congratulations! You have been shortlisted",
                "html": f"""
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 40px 20px;">
                    <div style="background: #1a2e44; padding: 30px; border-radius: 12px; text-align: center; margin-bottom: 30px;">
                        <h1 style="color: white; margin: 0; font-size: 28px;">CastIQ</h1>
                        <p style="color: #94a3b8; margin: 8px 0 0;">AI-Powered Casting Platform</p>
                    </div>

                    <h2 style="color: #1a2e44; font-size: 24px;">You have been shortlisted!</h2>

                    <p style="color: #475569; font-size: 16px; line-height: 1.6;">
                        Dear {update.actor_name or 'Actor'},
                    </p>

                    <p style="color: #475569; font-size: 16px; line-height: 1.6;">
                        Congratulations! The casting director has reviewed your audition tape
                        for <strong>{update.role_title or 'the role'}</strong> and has shortlisted you
                        for further consideration.
                    </p>

                    <div style="background: #f0fdf4; border: 1px solid #86efac; border-radius: 8px; padding: 20px; margin: 24px 0;">
                        <p style="color: #166534; font-weight: bold; margin: 0 0 8px;">What happens next?</p>
                        <ul style="color: #166534; margin: 0; padding-left: 20px;">
                            <li>The casting director will be in touch with further details</li>
                            <li>Check your CastIQ dashboard for status updates</li>
                            <li>Keep your profile and contact details up to date</li>
                        </ul>
                    </div>

                    <p style="color: #475569; font-size: 16px; line-height: 1.6;">
                        Best of luck with the next steps!
                    </p>

                    <p style="color: #475569; font-size: 16px;">
                        The CastIQ Team
                    </p>

                    <div style="border-top: 1px solid #e2e8f0; margin-top: 30px; padding-top: 20px; text-align: center;">
                        <p style="color: #94a3b8; font-size: 12px;">
                            This email was sent by CastIQ — AI-Powered Casting Platform
                        </p>
                    </div>
                </div>
                """
            })
        except Exception as e:
            print(f"Email failed: {e}")

    return {"message": "Updated", "submission": res.data[0]}