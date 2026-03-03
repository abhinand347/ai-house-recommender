"""
main.py — FastAPI backend for the AI House Plan Recommender.

Endpoint:
  POST /recommend
    Body: { "area": int, "budget": int, "rooms": int, "floors": int }
    Returns: Top 3 matching house plans as JSON

Scoring: Normalized Euclidean-like weighted distance across 4 features.
Lower score = better match.
"""

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
import math

from database import init_db, get_all_plans

# ── App Setup ──────────────────────────────────────────────────────────────────

app = FastAPI(
    title="AI House Plan Recommender",
    description="Recommends the top 3 matching house plans based on user inputs.",
    version="1.0.0",
)

# Allow all origins during development; tighten this when deploying to production
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialise DB on startup
@app.on_event("startup")
def startup_event():
    init_db()
    print("[API] Database initialised and ready.")


# ── Request / Response Models ─────────────────────────────────────────────────

class RecommendRequest(BaseModel):
    area: int = Field(..., gt=0, description="Plot size in square feet")
    budget: int = Field(..., gt=0, description="Budget in INR (Indian Rupees)")
    rooms: int = Field(..., ge=1, le=10, description="Number of bedrooms required")
    floors: int = Field(..., ge=1, le=5, description="Number of floors required")


class PlanResult(BaseModel):
    id: int
    name: str
    area_sqft: int
    budget_min: int
    budget_max: int
    price_range: str
    rooms: int
    floors: int
    style: str
    room_list: list[str]
    description: str
    match_score: float  # lower = better match (0–1 normalised)


# ── Scoring Logic ─────────────────────────────────────────────────────────────

# Feature weights — how much each dimension matters for matching
WEIGHTS = {
    "area":   0.35,
    "budget": 0.35,
    "rooms":  0.20,
    "floors": 0.10,
}

# Normalisation ranges — used to scale features to 0–1
RANGES = {
    "area":   (400, 3500),      # sqft
    "budget": (500000, 30000000),  # INR
    "rooms":  (1, 5),
    "floors": (1, 3),
}


def normalize(value: float, min_val: float, max_val: float) -> float:
    """Clamp and normalise a value to the [0, 1] range."""
    clamped = max(min_val, min(max_val, value))
    return (clamped - min_val) / (max_val - min_val)


def score_plan(plan: dict, req: RecommendRequest) -> float:
    """
    Compute a weighted distance score between user request and a plan.
    Lower score = better match.
    """
    # Normalise user inputs
    u_area   = normalize(req.area,   *RANGES["area"])
    u_budget = normalize(req.budget, *RANGES["budget"])
    u_rooms  = normalize(req.rooms,  *RANGES["rooms"])
    u_floors = normalize(req.floors, *RANGES["floors"])

    # Normalise plan features — use midpoint of budget range for matching
    p_budget_mid = (plan["budget_min"] + plan["budget_max"]) / 2
    p_area   = normalize(plan["area_sqft"],  *RANGES["area"])
    p_budget = normalize(p_budget_mid,       *RANGES["budget"])
    p_rooms  = normalize(plan["rooms"],      *RANGES["rooms"])
    p_floors = normalize(plan["floors"],     *RANGES["floors"])

    # Weighted squared differences
    dist = (
        WEIGHTS["area"]   * (u_area   - p_area)   ** 2 +
        WEIGHTS["budget"] * (u_budget - p_budget) ** 2 +
        WEIGHTS["rooms"]  * (u_rooms  - p_rooms)  ** 2 +
        WEIGHTS["floors"] * (u_floors - p_floors) ** 2
    )

    return round(math.sqrt(dist), 6)


def format_inr(amount: int) -> str:
    """Format an INR amount as a human-readable string (e.g. ₹30 L, ₹1.2 Cr)."""
    if amount >= 10_000_000:
        return f"₹{amount / 10_000_000:.1f} Cr"
    elif amount >= 100_000:
        return f"₹{amount / 100_000:.0f} L"
    else:
        return f"₹{amount:,}"


# ── Endpoints ─────────────────────────────────────────────────────────────────

@app.get("/")
def root():
    return {"message": "AI House Plan Recommender API is running 🏠"}


@app.post("/recommend", response_model=list[PlanResult])
def recommend(req: RecommendRequest):
    """
    Returns the top 3 house plans that best match the given inputs.
    Matching is done via weighted normalised Euclidean distance.
    """
    plans = get_all_plans()
    if not plans:
        raise HTTPException(status_code=500, detail="No plans found in database.")

    # Score and sort all plans
    scored = sorted(plans, key=lambda p: score_plan(p, req))

    # Build response for top 3
    results = []
    for plan in scored[:3]:
        results.append(PlanResult(
            id=plan["id"],
            name=plan["name"],
            area_sqft=plan["area_sqft"],
            budget_min=plan["budget_min"],
            budget_max=plan["budget_max"],
            price_range=f"{format_inr(plan['budget_min'])} – {format_inr(plan['budget_max'])}",
            rooms=plan["rooms"],
            floors=plan["floors"],
            style=plan["style"],
            room_list=plan["room_list"],
            description=plan["description"],
            match_score=score_plan(plan, req),
        ))

    return results
