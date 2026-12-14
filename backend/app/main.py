from fastapi import FastAPI, HTTPException
from sqlalchemy import text
from sqlalchemy.exc import SQLAlchemyError

from app.database import engine


app = FastAPI(
    title="Schemly API",
    description="Construction Cost Forecasting and Budgeting System",
    version="0.1.0"
)


@app.get("/")
def root():
    return {
        "message": "Welcome to Schemly API"
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "service": "schemly-backend"
    }


@app.get("/health/database")
def database_health_check():
    try:
        with engine.connect() as connection:
            database_name = connection.execute(
                text("SELECT current_database()")
            ).scalar_one()

        return {
            "status": "healthy",
            "database": database_name,
            "connection": "successful"
        }

    except SQLAlchemyError:
        raise HTTPException(
            status_code=503,
            detail="Database connection failed"
        )