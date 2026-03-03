"""
Pre-defined house plans used for recommendation matching.
Each plan contains:
  - id, name
  - area_sqft (plot size)
  - budget_min, budget_max (in INR)
  - rooms (bedroom count)
  - floors
  - room_list: list of room type strings used by the SVG generator
"""

HOUSE_PLANS = [
    {
        "id": 1,
        "name": "Compact Cottage",
        "area_sqft": 600,
        "budget_min": 800000,
        "budget_max": 1500000,
        "rooms": 1,
        "floors": 1,
        "style": "Minimalist",
        "room_list": ["Living Room", "Bedroom", "Kitchen", "Bathroom"],
        "description": "A cozy single-bedroom cottage perfect for individuals or couples on a tight budget."
    },
    {
        "id": 2,
        "name": "Urban Studio",
        "area_sqft": 500,
        "budget_min": 600000,
        "budget_max": 1200000,
        "rooms": 1,
        "floors": 1,
        "style": "Modern",
        "room_list": ["Open Living/Kitchen", "Bedroom", "Bathroom"],
        "description": "An open-plan studio ideal for urban professionals seeking efficient space."
    },
    {
        "id": 3,
        "name": "Garden Bungalow",
        "area_sqft": 900,
        "budget_min": 1500000,
        "budget_max": 2500000,
        "rooms": 2,
        "floors": 1,
        "style": "Traditional",
        "room_list": ["Living Room", "Bedroom 1", "Bedroom 2", "Kitchen", "Bathroom", "Garden Porch"],
        "description": "A 2-bedroom single-floor bungalow with a charming garden porch."
    },
    {
        "id": 4,
        "name": "Classic Family Home",
        "area_sqft": 1200,
        "budget_min": 2500000,
        "budget_max": 4000000,
        "rooms": 3,
        "floors": 1,
        "style": "Traditional",
        "room_list": ["Living Room", "Bedroom 1", "Bedroom 2", "Bedroom 3", "Kitchen", "Dining", "Bathroom 1", "Bathroom 2"],
        "description": "A spacious single-floor 3-bedroom home ideal for small families."
    },
    {
        "id": 5,
        "name": "Modern Duplex",
        "area_sqft": 1500,
        "budget_min": 4000000,
        "budget_max": 7000000,
        "rooms": 3,
        "floors": 2,
        "style": "Modern",
        "room_list": ["Living Room", "Kitchen", "Dining", "Bedroom 1", "Bedroom 2", "Bedroom 3", "Bathroom 1", "Bathroom 2", "Balcony"],
        "description": "A contemporary 2-floor duplex with an open-plan ground floor and bedrooms upstairs."
    },
    {
        "id": 6,
        "name": "Suburban Villa",
        "area_sqft": 2000,
        "budget_min": 6000000,
        "budget_max": 10000000,
        "rooms": 4,
        "floors": 2,
        "style": "Modern",
        "room_list": ["Living Room", "Kitchen", "Dining", "Study", "Bedroom 1", "Bedroom 2", "Bedroom 3", "Master Bedroom", "Bathroom 1", "Bathroom 2", "Bathroom 3", "Garage"],
        "description": "A premium 4-bedroom villa with a study room and attached garage."
    },
    {
        "id": 7,
        "name": "Eco Retreat",
        "area_sqft": 800,
        "budget_min": 1200000,
        "budget_max": 2000000,
        "rooms": 2,
        "floors": 1,
        "style": "Eco",
        "room_list": ["Living Room", "Bedroom 1", "Bedroom 2", "Kitchen", "Bathroom", "Solar Porch"],
        "description": "An eco-friendly 2-bedroom home designed for sustainable living."
    },
    {
        "id": 8,
        "name": "Townhouse Classic",
        "area_sqft": 1800,
        "budget_min": 5000000,
        "budget_max": 8500000,
        "rooms": 4,
        "floors": 3,
        "style": "Traditional",
        "room_list": ["Living Room", "Kitchen", "Dining", "Bedroom 1", "Bedroom 2", "Bedroom 3", "Master Bedroom", "Bathroom 1", "Bathroom 2", "Terrace"],
        "description": "A 3-floor townhouse with a rooftop terrace and 4 bedrooms."
    },
    {
        "id": 9,
        "name": "Budget Starter",
        "area_sqft": 700,
        "budget_min": 900000,
        "budget_max": 1800000,
        "rooms": 2,
        "floors": 1,
        "style": "Minimalist",
        "room_list": ["Living Room", "Bedroom 1", "Bedroom 2", "Kitchen", "Bathroom"],
        "description": "An affordable 2-bedroom starter home perfect for young families."
    },
    {
        "id": 10,
        "name": "Luxury Penthouse",
        "area_sqft": 3000,
        "budget_min": 15000000,
        "budget_max": 30000000,
        "rooms": 5,
        "floors": 2,
        "style": "Luxury",
        "room_list": ["Grand Living Room", "Kitchen", "Dining", "Master Bedroom", "Bedroom 2", "Bedroom 3", "Bedroom 4", "Bedroom 5", "Bathroom 1", "Bathroom 2", "Bathroom 3", "Home Theater", "Gym", "Rooftop Pool"],
        "description": "A luxury penthouse with premium finishes, gym, home theatre and rooftop pool."
    },
    {
        "id": 11,
        "name": "Hill View Cottage",
        "area_sqft": 1000,
        "budget_min": 2000000,
        "budget_max": 3500000,
        "rooms": 2,
        "floors": 1,
        "style": "Rustic",
        "room_list": ["Living Room", "Bedroom 1", "Bedroom 2", "Kitchen", "Bathroom", "Verandah"],
        "description": "A rustic 2-bedroom cottage with a wrap-around verandah and hill-view design."
    },
    {
        "id": 12,
        "name": "Smart Home Pro",
        "area_sqft": 1600,
        "budget_min": 5500000,
        "budget_max": 9000000,
        "rooms": 3,
        "floors": 2,
        "style": "Smart/Tech",
        "room_list": ["Living Room", "Kitchen", "Dining", "Bedroom 1", "Bedroom 2", "Master Bedroom", "Bathroom 1", "Bathroom 2", "Home Office", "Utility Room"],
        "description": "A tech-integrated 3-bedroom home with a dedicated home office and utility room."
    },
    {
        "id": 13,
        "name": "Heritage Haveli",
        "area_sqft": 2500,
        "budget_min": 8000000,
        "budget_max": 14000000,
        "rooms": 5,
        "floors": 2,
        "style": "Heritage",
        "room_list": ["Central Courtyard", "Living Room", "Kitchen", "Dining", "Bedroom 1", "Bedroom 2", "Bedroom 3", "Bedroom 4", "Master Bedroom", "Bathroom 1", "Bathroom 2", "Bathroom 3", "Puja Room", "Store Room"],
        "description": "A heritage-inspired haveli with a central courtyard and traditional puja room."
    },
    {
        "id": 14,
        "name": "Compact Duplex",
        "area_sqft": 1100,
        "budget_min": 3000000,
        "budget_max": 5000000,
        "rooms": 3,
        "floors": 2,
        "style": "Modern",
        "room_list": ["Living Room", "Kitchen", "Bedroom 1", "Bedroom 2", "Bedroom 3", "Bathroom 1", "Bathroom 2"],
        "description": "A compact 2-floor duplex with smart space utilization across 3 bedrooms."
    },
    {
        "id": 15,
        "name": "Weekend Farmhouse",
        "area_sqft": 1400,
        "budget_min": 3500000,
        "budget_max": 6500000,
        "rooms": 3,
        "floors": 1,
        "style": "Rustic",
        "room_list": ["Living Room", "Kitchen", "Dining", "Bedroom 1", "Bedroom 2", "Bedroom 3", "Bathroom 1", "Bathroom 2", "Barn/Storage", "Open Deck"],
        "description": "A single-floor farmhouse retreat with an open deck and barn-style storage."
    },
]
