from fastapi import APIRouter
from pydantic import BaseModel
from typing import Optional
from supabase import create_client
import os, uuid

router = APIRouter()
supabase = create_client(os.getenv("SUPABASE_URL"), os.getenv("SUPABASE_KEY"))

class ActorCreate(BaseModel):
    name: str
    email: str
    union_status: Optional[str] = "Non-Union"
    skills: Optional[str] = ""

@router.get("/")
def get_actors():
    res = supabase.table("actors").select("*").execute()
    return {"actors": res.data, "count": len(res.data)}

@router.post("/", status_code=201)
def create_actor(actor: ActorCreate):
    payload = {"id": str(uuid.uuid4()), **actor.dict()}
    res = supabase.table("actors").insert(payload).execute()
    return {"message": "Actor created", "actor": res.data[0]}