from pydantic import BaseModel
from typing import Optional
from app.models import StatusEnum

class TaskBase(BaseModel):
    title: str
    description: Optional[str] = None

class TaskCreate(TaskBase):
    pass

class TaskUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    status: Optional[StatusEnum] = None

class Task(TaskBase):
    id: int
    status: StatusEnum

    class Config:
        orm_mode = True
