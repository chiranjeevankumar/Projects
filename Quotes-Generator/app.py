
from flask import Flask, render_template, jsonify, request
import sqlite3

app = Flask(__name__)

DATABASE = "quotes.db"


def connect_db():
    connection = sqlite3.connect(DATABASE)
    connection.row_factory = sqlite3.Row
    return connection


def create_table():
    connection = connect_db()

    connection.execute("""
        CREATE TABLE IF NOT EXISTS history (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            quote TEXT NOT NULL,
            author TEXT NOT NULL
        )
    """)

    connection.commit()
    connection.close()


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/save-quote", methods=["POST"])
def save_quote():
    data = request.get_json(silent=True) or {}

    quote = data.get("quote", "").strip()
    author = data.get("author", "Unknown").strip()

    if not quote:
        return jsonify({"error": "Quote is missing"}), 400

    if not author:
        author = "Unknown"

    connection = connect_db()

    connection.execute(
        "INSERT INTO history (quote, author) VALUES (?, ?)",
        (quote, author)
    )

    connection.commit()
    connection.close()

    return jsonify({
        "message": "Quote saved successfully"
    })


@app.route("/history", methods=["GET"])
def get_history():
    connection = connect_db()

    rows = connection.execute(
        "SELECT * FROM history ORDER BY id DESC"
    ).fetchall()

    connection.close()

    history = []

    for row in rows:
        history.append({
            "id": row["id"],
            "quote": row["quote"],
            "author": row["author"]
        })

    return jsonify(history)


@app.route("/history", methods=["DELETE"])
def clear_history():
    connection = connect_db()

    connection.execute("DELETE FROM history")

    connection.commit()
    connection.close()

    return jsonify({"message": "History cleared successfully"})


if __name__ == "__main__":
    create_table()
    app.run(debug=False, use_reloader=False)

