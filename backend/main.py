from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import Base, engine
from routes import workout_router, coach_router, progress_router
from models import Workout, Session, ChatMessage

# Create tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="FitForge AI",
    description="AI-powered fitness coach with personalized workout generation",
    version="1.0.0"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Import routers
from routes import workout as workout_module
from routes import coach as coach_module
from routes import progress as progress_module

workout_router = workout_module.router
coach_router = coach_module.router
progress_router = progress_module.router

# Include routers
app.include_router(workout_router)
app.include_router(coach_router)
app.include_router(progress_router)


@app.get("/")
def root():
    return {
        "message": "Welcome to FitForge AI",
        "docs": "/docs",
        "health": "/health"
    }


@app.get("/health")
def health_check():
    return {"status": "healthy"}


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
