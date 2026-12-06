
from flask import Flask, render_template, jsonify
import sqlite3

app = Flask(__name__)


# Connect to database
def get_db_connection():
    connection = sqlite3.connect("coffee.db")
    connection.row_factory = sqlite3.Row
    return connection


# Create coffee table
def create_table():
    connection = get_db_connection()

    connection.execute("""
        CREATE TABLE IF NOT EXISTS coffee (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            description TEXT NOT NULL,
            votes INTEGER DEFAULT 0
        )
    """)

    # Insert sample coffee items only once
    count = connection.execute(
        "SELECT COUNT(*) FROM coffee"
    ).fetchone()[0]

    if count == 0:
        coffee_items = [
            ("Espresso", "Strong and rich coffee"),
            ("Cappuccino", "Coffee with steamed milk foam"),
            ("Latte", "Smooth coffee with creamy milk"),
            ("Mocha", "Coffee with chocolate flavor"),
            ("Americano", "Classic black coffee"),
            ("Cold Coffee", "Refreshing chilled coffee")
        ]

        connection.executemany(
            "INSERT INTO coffee (name, description) VALUES (?, ?)",
            coffee_items
        )

    connection.commit()
    connection.close()


# Home page
@app.route("/")
def home():
    return render_template("index.html")


# Get all coffee items
@app.route("/coffees", methods=["GET"])
def get_coffees():
    connection = get_db_connection()

    coffees = connection.execute(
        "SELECT * FROM coffee ORDER BY id"
    ).fetchall()

    connection.close()

    return jsonify([dict(coffee) for coffee in coffees])


# Vote for a coffee
@app.route("/vote/<int:coffee_id>", methods=["POST"])
def vote(coffee_id):
    connection = get_db_connection()

    cursor = connection.execute(
        "UPDATE coffee SET votes = votes + 1 WHERE id = ?",
        (coffee_id,)
    )

    connection.commit()

    coffee = connection.execute(
        "SELECT * FROM coffee WHERE id = ?",
        (coffee_id,)
    ).fetchone()

    connection.close()

    if cursor.rowcount == 0:
        return jsonify({"error": "Coffee not found"}), 404

    return jsonify(dict(coffee))


# Start application
if __name__ == "__main__":
    create_table()
    app.run(debug=False, use_reloader=False)
