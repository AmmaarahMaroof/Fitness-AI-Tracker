from pydantic import BaseModel
from datetime import datetime
from typing import Optional


# Workout Schemas
class WorkoutRequest(BaseModel):
    user_id: str
    goal: str
    fitness_level: str
    available_equipment: Optional[str] = None
    duration_minutes: int


class WorkoutResponse(BaseModel):
    id: int
    user_id: str
    goal: str
    fitness_level: str
    available_equipment: Optional[str]
    duration_minutes: int
    workout_plan: str
    created_at: datetime

    class Config:
        from_attributes = True


# Session Schemas
class SessionCreate(BaseModel):
    user_id: str
    workout_id: Optional[int] = None
    duration_minutes: int
    exercises_completed: int
    notes: Optional[str] = None
    intensity: Optional[float] = None


class SessionResponse(BaseModel):
    id: int
    user_id: str
    workout_id: Optional[int]
    duration_minutes: int
    exercises_completed: int
    notes: Optional[str]
    intensity: Optional[float]
    created_at: datetime

    class Config:
        from_attributes = True


# Chat Message Schemas
class ChatMessageCreate(BaseModel):
    user_id: str
    content: str


class ChatMessageResponse(BaseModel):
    id: int
    user_id: str
    role: str
    content: str
    created_at: datetime

    class Config:
        from_attributes = True


class ChatRequest(BaseModel):
    user_id: str
    message: str


class ChatResponse(BaseModel):
    response: str
    messages: list[ChatMessageResponse]
