from fastapi import APIRouter
from pydantic import BaseModel
from typing import Optional
from supabase import create_client
import os, uuid

router = APIRouter()
supabase = create_client(os.getenv("SUPABASE_URL"), os.getenv("SUPABASE_KEY"))

class SubmissionCreate(BaseModel):
    actor_id: str
    role_id: str
    tape_url: Optional[str] = ""

class StatusUpdate(BaseModel):
    status: str

@router.get("/")
def get_submissions():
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
    return {"message": "Updated", "submission": res.data[0]}