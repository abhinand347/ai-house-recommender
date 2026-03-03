"""
database.py — SQLite setup for the AI House Plan Recommender.
Creates the `plans` table and seeds it from plans.py on first run.
"""

import sqlite3
import json
import os
from plans import HOUSE_PLANS

DB_PATH = os.path.join(os.path.dirname(__file__), "plans.db")


def get_connection():
    """Return a new SQLite connection."""
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row  # rows behave like dicts
    return conn


def init_db():
    """Create the plans table and seed it if empty."""
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS plans (
            id          INTEGER PRIMARY KEY,
            name        TEXT    NOT NULL,
            area_sqft   INTEGER NOT NULL,
            budget_min  INTEGER NOT NULL,
            budget_max  INTEGER NOT NULL,
            rooms       INTEGER NOT NULL,
            floors      INTEGER NOT NULL,
            style       TEXT,
            room_list   TEXT    NOT NULL,   -- JSON array stored as string
            description TEXT
        )
    """)

    # Seed only if table is empty
    cursor.execute("SELECT COUNT(*) FROM plans")
    count = cursor.fetchone()[0]

    if count == 0:
        for plan in HOUSE_PLANS:
            cursor.execute("""
                INSERT INTO plans
                    (id, name, area_sqft, budget_min, budget_max, rooms, floors, style, room_list, description)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """, (
                plan["id"],
                plan["name"],
                plan["area_sqft"],
                plan["budget_min"],
                plan["budget_max"],
                plan["rooms"],
                plan["floors"],
                plan["style"],
                json.dumps(plan["room_list"]),
                plan["description"],
            ))
        print(f"[DB] Seeded {len(HOUSE_PLANS)} house plans.")
    else:
        print(f"[DB] Database already has {count} plans — skipping seed.")

    conn.commit()
    conn.close()


def get_all_plans():
    """Fetch all plans from the database as a list of dicts."""
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM plans")
    rows = cursor.fetchall()
    conn.close()

    plans = []
    for row in rows:
        plan = dict(row)
        plan["room_list"] = json.loads(plan["room_list"])
        plans.append(plan)
    return plans
