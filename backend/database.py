from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.ext.declarative import declarative_base
from config import settings

# Use SQLite for development if PostgreSQL URL is not set
if settings.database_url.startswith("postgresql"):
    engine = create_engine(settings.database_url, echo=settings.debug)
else:
    # Fallback to SQLite for local development
    engine = create_engine("sqlite:///./fitforge.db", echo=settings.debug)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
