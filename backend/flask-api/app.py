from flask import Flask, jsonify, request
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

HOTELS = [
    {"id": 1, "name": "Green Valley Grand", "city": "Ooty", "rating": 4.8, "price": 2850},
    {"id": 2, "name": "Royal Heritage House", "city": "Thanjavur", "rating": 4.7, "price": 3400},
    {"id": 3, "name": "Marina Crown", "city": "Chennai", "rating": 4.6, "price": 5200},
    {"id": 4, "name": "Lakeview Retreat", "city": "Kodaikanal", "rating": 4.9, "price": 4600},
]

@app.get("/")
def home():
    return jsonify({"project": "Guhan Hotel Booking Website", "status": "Flask API running"})

@app.get("/api/hotels")
def hotels():
    city = request.args.get("city")
    if city:
        return jsonify([h for h in HOTELS if h["city"].lower() == city.lower()])
    return jsonify(HOTELS)

@app.get("/api/hotels/<int:hotel_id>")
def hotel(hotel_id):
    item = next((h for h in HOTELS if h["id"] == hotel_id), None)
    return jsonify(item) if item else ({"error": "Hotel not found"}, 404)

if __name__ == "__main__":
    app.run(debug=True, port=5000)
