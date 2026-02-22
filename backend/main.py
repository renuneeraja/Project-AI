from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import create_engine, Column, Integer, Float, Boolean, DateTime
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
from pydantic import BaseModel
from datetime import datetime
from typing import List

app = FastAPI(title="Mobile Sales Forecaster Backend")

# Allow frontend (localhost:5173 or 5174) to connect
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:5174", "http://127.0.0.1:5173", "http://127.0.0.1:5174"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ─── SQLite Database ──────────────────────────────────────────────────────────────
DATABASE_URL = "sqlite:///./simulations.db"
engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

class Simulation(Base):
    __tablename__ = "simulations"

    id = Column(Integer, primary_key=True, index=True)
    timestamp = Column(DateTime, default=datetime.utcnow)
    camera_mp = Column(Float)
    battery_mah = Column(Float)
    has_5g = Column(Boolean)
    price_rs = Column(Float)
    marketing_cr = Column(Float)
    sentiment_score = Column(Float)
    competitor_launches = Column(Integer)
    economic_index = Column(Float)
    predicted_sales = Column(Integer)

# Create tables if they don't exist
Base.metadata.create_all(bind=engine)

# ─── Pydantic Models ──────────────────────────────────────────────────────────────
class SimulationCreate(BaseModel):
    camera_mp: float
    battery_mah: float
    has_5g: bool
    price_rs: float
    marketing_cr: float
    sentiment_score: float
    competitor_launches: int
    economic_index: float
    predicted_sales: int

class SimulationOut(BaseModel):
    id: int
    timestamp: datetime
    camera_mp: float
    battery_mah: float
    has_5g: bool
    price_rs: float
    marketing_cr: float
    sentiment_score: float
    competitor_launches: int
    economic_index: float
    predicted_sales: int

    class Config:
        from_attributes = True

# ─── Mock Predict Function ────────────────────────────────────────────────────────
# Replace this later with your real XGBoost / LightGBM model
def mock_predict(data: dict) -> int:
    base = 500_000
    score = (
        data["camera_mp"] * 1200 +
        data["battery_mah"] * 80 +
        (90_000 if data["has_5g"] else 0) +
        (80_000 - data["price_rs"] * 40) +
        data["marketing_cr"] * 25_000 +
        data["sentiment_score"] * 150_000 +
        data["competitor_launches"] * (-60_000) +
        data["economic_index"] * 4_000
    )
    return int(base + score * (0.92 + 0.16 * 0.5))  # some randomness

# ─── Endpoints ────────────────────────────────────────────────────────────────────

@app.post("/predict", response_model=int)
def predict_sales(sim: SimulationCreate):
    """
    Get predicted sales for given phone configuration (mock for now)
    """
    data = sim.dict()
    predicted = mock_predict(data)
    return predicted


@app.post("/simulations", response_model=SimulationOut)
def create_simulation(sim: SimulationCreate):
    """
    Save a simulation run to database
    """
    db = SessionLocal()
    try:
        db_sim = Simulation(**sim.dict())
        db.add(db_sim)
        db.commit()
        db.refresh(db_sim)
        return db_sim
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=str(e))
    finally:
        db.close()


@app.get("/simulations", response_model=List[SimulationOut])
def get_all_simulations():
    """
    Get all saved simulations (history)
    """
    db = SessionLocal()
    try:
        simulations = db.query(Simulation).order_by(Simulation.timestamp.desc()).all()
        return simulations
    finally:
        db.close()


@app.get("/")
def root():
    return {"message": "Mobile Sales Forecaster Backend is running 🚀"}


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8000, reload=True)