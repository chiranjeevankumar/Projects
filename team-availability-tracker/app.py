
from flask import Flask, render_template, jsonify, request
import sqlite3

app = Flask(__name__)

DATABASE = "team.db"


def connect_db():
    connection = sqlite3.connect(DATABASE)
    connection.row_factory = sqlite3.Row
    return connection


def create_table():
    connection = connect_db()

    connection.execute("""
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            role TEXT NOT NULL,
            available INTEGER DEFAULT 1
        )
    """)

    count = connection.execute(
        "SELECT COUNT(*) FROM users"
    ).fetchone()[0]

    if count == 0:
        users = [
            ("Rahul Sharma", "Frontend Developer", 1),
            ("Priya Reddy", "Backend Developer", 1),
            ("Arjun Kumar", "UI/UX Designer", 0),
            ("Sneha Patel", "Python Developer", 1),
            ("Vikram Singh", "Tester", 0),
            ("Ananya Rao", "Project Manager", 1)
        ]

        connection.executemany(
            "INSERT INTO users (name, role, available) VALUES (?, ?, ?)",
            users
        )

    connection.commit()
    connection.close()


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/users", methods=["GET"])
def get_users():
    connection = connect_db()

    users = connection.execute(
        "SELECT * FROM users ORDER BY id"
    ).fetchall()

    connection.close()

    result = []

    for user in users:
        result.append({
            "id": user["id"],
            "name": user["name"],
            "role": user["role"],
            "available": bool(user["available"])
        })

    return jsonify(result)


@app.route("/update-availability/<int:user_id>", methods=["POST"])
def update_availability(user_id):
    data = request.get_json(silent=True) or {}

    available = data.get("available")

    if not isinstance(available, bool):
        return jsonify({"error": "Invalid availability value"}), 400

    connection = connect_db()

    cursor = connection.execute(
        "UPDATE users SET available = ? WHERE id = ?",
        (int(available), user_id)
    )

    connection.commit()

    if cursor.rowcount == 0:
        connection.close()
        return jsonify({"error": "User not found"}), 404

    connection.close()

    return jsonify({
        "message": "Availability updated successfully",
        "available": available
    })


if __name__ == "__main__":
    create_table()
    app.run(debug=False, use_reloader=False)

