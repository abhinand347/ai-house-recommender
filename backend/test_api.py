# test_api.py — Quick test for the /recommend endpoint
import urllib.request
import json

payload = {"area": 1200, "budget": 3000000, "rooms": 3, "floors": 1}
data = json.dumps(payload).encode("utf-8")
req = urllib.request.Request(
    "http://localhost:8000/recommend",
    data=data,
    headers={"Content-Type": "application/json"},
    method="POST",
)

with urllib.request.urlopen(req) as resp:
    results = json.loads(resp.read())

print("Top 3 Matching Plans:")
print("=" * 60)
for i, p in enumerate(results, 1):
    budget_range = f"INR {p['budget_min']:,} - {p['budget_max']:,}"
    print(f"{i}. {p['name']}")
    print(f"   Area     : {p['area_sqft']} sqft")
    print(f"   Budget   : {budget_range}")
    print(f"   Bedrooms : {p['rooms']}  |  Floors: {p['floors']}")
    print(f"   Style    : {p['style']}")
    print(f"   Score    : {p['match_score']} (lower = better)")
    print(f"   Rooms    : {p['room_list']}")
    print()
