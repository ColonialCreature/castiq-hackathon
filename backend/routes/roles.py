from fastapi import APIRouter, Query
from pydantic import BaseModel
from typing import Optional
from supabase import create_client
from dotenv import load_dotenv
import os, uuid

load_dotenv()

router = APIRouter()
supabase = create_client(os.getenv("SUPABASE_URL"), os.getenv("SUPABASE_KEY"))

class RoleCreate(BaseModel):
    title: str
    genre: str
    description: str
    deadline: Optional[str] = None
    created_by_email: Optional[str] = None
    created_by_name: Optional[str] = None

@router.get("/")
def get_roles(director_email: Optional[str] = Query(default=None)):
    query = supabase.table("roles").select("*")

    if director_email:
        query = query.eq("created_by_email", director_email.strip().lower())

    res = query.order("created_at", desc=True).execute()
    return {"roles": res.data, "count": len(res.data)}

@router.post("/", status_code=201)
def create_role(role: RoleCreate):
    payload = {
        "id": str(uuid.uuid4()),
        "title": role.title,
        "genre": role.genre,
        "description": role.description,
        "deadline": role.deadline,
        "created_by_email": role.created_by_email.strip().lower() if role.created_by_email else None,
        "created_by_name": role.created_by_name.strip() if role.created_by_name else None,
    }
    res = supabase.table("roles").insert(payload).execute()
    return {"message": "Role created", "role": res.data[0]}