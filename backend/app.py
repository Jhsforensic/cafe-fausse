from flask import Flask, request, jsonify
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS
import random

app = Flask(__name__)
CORS(app)  # Allow requests from React frontend

# -------- CONFIGURATION --------
app.config["SQLALCHEMY_DATABASE_URI"] = "sqlite:///cafe_fausse.db"  # Database file
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

db = SQLAlchemy(app)

# -------- MODELS --------
class Customer(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(50), nullable=False)
    email = db.Column(db.String(100), nullable=False)
    phone = db.Column(db.String(20), nullable=False)
    reservations = db.relationship("Reservation", backref="customer", lazy=True)

class Reservation(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    customer_id = db.Column(db.Integer, db.ForeignKey("customer.id"), nullable=False)
    time_slot = db.Column(db.String(50), nullable=False)
    guests = db.Column(db.Integer, nullable=False)
    table_number = db.Column(db.Integer, nullable=False)

class Newsletter(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    email = db.Column(db.String(100), unique=True, nullable=False)

# Create tables once when app starts
with app.app_context():
    db.create_all()

# -------- ROUTES --------

@app.route("/")
def home():
    return jsonify({
        "message": "Welcome to Café Fausse API ☕",
        "endpoints": {
            "POST /api/reservations": "Create a table reservation",
            "POST /api/newsletter": "Subscribe to newsletter"
        }
    })

@app.route("/api/reservations", methods=["POST"])
def reserve():
    data = request.get_json()
    name = data.get("name")
    email = data.get("email")
    phone = data.get("phone")
    guests = data.get("guests")
    time_slot = data.get("timeSlot")

    if not all([name, email, phone, guests, time_slot]):
        return jsonify({"error": "Missing required fields"}), 400

    customer = Customer(name=name, email=email, phone=phone)
    db.session.add(customer)
    db.session.commit()

    table = random.randint(1, 30)
    reservation = Reservation(
        customer_id=customer.id,
        time_slot=time_slot,
        guests=guests,
        table_number=table
    )
    db.session.add(reservation)
    db.session.commit()

    return jsonify({"status": "success", "table": table}), 201


@app.route("/api/newsletter", methods=["POST"])
def newsletter():
    data = request.get_json()
    email = data.get("email")

    if not email:
        return jsonify({"error": "Email is required"}), 400

    if Newsletter.query.filter_by(email=email).first():
        return jsonify({"message": "Already subscribed"}), 200

    entry = Newsletter(email=email)
    db.session.add(entry)
    db.session.commit()

    return jsonify({"message": "Thank you for subscribing!"}), 201


# -------- RUN SERVER --------
if __name__ == "__main__":
    # ✅ Make Flask accessible on your local network IP (so other devices can connect)
    app.run(host="192.168.56.1", port=5000, debug=True)
