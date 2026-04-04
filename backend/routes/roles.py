from fastapi import APIRouter
from pydantic import BaseModel
from typing import Optional
from supabase import create_client
import os, uuid

router = APIRouter()
supabase = create_client(os.getenv("SUPABASE_URL"), os.getenv("SUPABASE_KEY"))

class RoleCreate(BaseModel):
    title: str
    genre: str
    description: str
    deadline: Optional[str] = None

@router.get("/")
def get_roles():
    res = supabase.table("roles").select("*").execute()
    return {"roles": res.data, "count": len(res.data)}

@router.post("/", status_code=201)
def create_role(role: RoleCreate):
    payload = {"id": str(uuid.uuid4()), **role.dict()}
    res = supabase.table("roles").insert(payload).execute()
    return {"message": "Role created", "role": res.data[0]}