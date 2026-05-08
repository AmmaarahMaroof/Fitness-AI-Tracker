from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from database import get_db
from schemas import SessionCreate, SessionResponse
from models import Session as SessionModel

router = APIRouter(prefix="/api/progress", tags=["progress"])


@router.post("/sessions", response_model=SessionResponse)
def log_session(session_data: SessionCreate, db: Session = Depends(get_db)):
    """Log a completed workout session."""
    try:
        db_session = SessionModel(
            user_id=session_data.user_id,
            workout_id=session_data.workout_id,
            duration_minutes=session_data.duration_minutes,
            exercises_completed=session_data.exercises_completed,
            notes=session_data.notes,
            intensity=session_data.intensity
        )
        db.add(db_session)
        db.commit()
        db.refresh(db_session)
        return db_session
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/sessions/{user_id}", response_model=list[SessionResponse])
def get_user_sessions(user_id: str, db: Session = Depends(get_db)):
    """Get all logged sessions for a user."""
    sessions = db.query(SessionModel).filter(
        SessionModel.user_id == user_id
    ).order_by(SessionModel.created_at.desc()).all()
    return sessions


@router.get("/stats/{user_id}")
def get_user_stats(user_id: str, db: Session = Depends(get_db)):
    """Get workout statistics for a user."""
    sessions = db.query(SessionModel).filter(
        SessionModel.user_id == user_id
    ).all()

    if not sessions:
        return {
            "total_sessions": 0,
            "total_minutes": 0,
            "average_intensity": 0,
            "total_exercises": 0
        }

    total_sessions = len(sessions)
    total_minutes = sum(s.duration_minutes for s in sessions)
    avg_intensity = sum(s.intensity for s in sessions if s.intensity) / len([s for s in sessions if s.intensity]) if any(s.intensity for s in sessions) else 0
    total_exercises = sum(s.exercises_completed for s in sessions)

    return {
        "total_sessions": total_sessions,
        "total_minutes": total_minutes,
        "average_intensity": round(avg_intensity, 2),
        "total_exercises": total_exercises
    }


@router.delete("/sessions/{session_id}")
def delete_session(session_id: int, db: Session = Depends(get_db)):
    """Delete a logged session."""
    session = db.query(SessionModel).filter(SessionModel.id == session_id).first()
    if not session:
        raise HTTPException(status_code=404, detail="Session not found")
    
    db.delete(session)
    db.commit()
    return {"message": "Session deleted"}
