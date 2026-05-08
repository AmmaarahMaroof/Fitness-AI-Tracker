from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from database import get_db
from schemas import WorkoutRequest, WorkoutResponse
from models import Workout
from services import ai_service

router = APIRouter(prefix="/api/workouts", tags=["workouts"])


@router.post("/generate", response_model=WorkoutResponse)
def generate_workout(request: WorkoutRequest, db: Session = Depends(get_db)):
    """Generate a personalized workout plan."""
    try:
        # Generate workout using Claude
        workout_plan = ai_service.generate_workout(
            goal=request.goal,
            fitness_level=request.fitness_level,
            equipment=request.available_equipment or "None",
            duration=request.duration_minutes
        )

        # Save workout to database
        db_workout = Workout(
            user_id=request.user_id,
            goal=request.goal,
            fitness_level=request.fitness_level,
            available_equipment=request.available_equipment,
            duration_minutes=request.duration_minutes,
            workout_plan=workout_plan
        )
        db.add(db_workout)
        db.commit()
        db.refresh(db_workout)

        return db_workout
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/{workout_id}", response_model=WorkoutResponse)
def get_workout(workout_id: int, db: Session = Depends(get_db)):
    """Get a specific workout by ID."""
    workout = db.query(Workout).filter(Workout.id == workout_id).first()
    if not workout:
        raise HTTPException(status_code=404, detail="Workout not found")
    return workout


@router.get("/user/{user_id}", response_model=list[WorkoutResponse])
def get_user_workouts(user_id: str, db: Session = Depends(get_db)):
    """Get all workouts for a user."""
    workouts = db.query(Workout).filter(Workout.user_id == user_id).order_by(Workout.created_at.desc()).all()
    return workouts