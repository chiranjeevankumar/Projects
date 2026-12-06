
from flask import Flask, render_template, request, jsonify
import sqlite3

app = Flask(__name__)


# Connect to database
def get_db_connection():
    connection = sqlite3.connect("notes.db")
    connection.row_factory = sqlite3.Row
    return connection


# Create notes table
def create_table():
    connection = get_db_connection()

    connection.execute("""
        CREATE TABLE IF NOT EXISTS notes (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            content TEXT NOT NULL
        )
    """)

    connection.commit()
    connection.close()


# Home page
@app.route("/")
def home():
    return render_template("index.html")


# Get all notes
@app.route("/notes", methods=["GET"])
def get_notes():
    connection = get_db_connection()

    notes = connection.execute(
        "SELECT * FROM notes ORDER BY id DESC"
    ).fetchall()

    connection.close()

    return jsonify([dict(note) for note in notes])


# Add a new note
@app.route("/notes", methods=["POST"])
def add_note():
    data = request.json

    connection = get_db_connection()

    cursor = connection.execute(
        "INSERT INTO notes (title, content) VALUES (?, ?)",
        (data["title"], data["content"])
    )

    connection.commit()

    note = connection.execute(
        "SELECT * FROM notes WHERE id = ?",
        (cursor.lastrowid,)
    ).fetchone()

    connection.close()

    return jsonify(dict(note))


# Edit an existing note
@app.route("/notes/<int:note_id>", methods=["PUT"])
def edit_note(note_id):
    data = request.json

    connection = get_db_connection()

    connection.execute(
        "UPDATE notes SET title = ?, content = ? WHERE id = ?",
        (data["title"], data["content"], note_id)
    )

    connection.commit()

    note = connection.execute(
        "SELECT * FROM notes WHERE id = ?",
        (note_id,)
    ).fetchone()

    connection.close()

    if note is None:
        return jsonify({"error": "Note not found"}), 404

    return jsonify(dict(note))


# Delete a note
@app.route("/notes/<int:note_id>", methods=["DELETE"])
def delete_note(note_id):
    connection = get_db_connection()

    connection.execute(
        "DELETE FROM notes WHERE id = ?",
        (note_id,)
    )

    connection.commit()
    connection.close()

    return jsonify({"message": "Note deleted"})


# Start application
if __name__ == "__main__":
    create_table()
    app.run(debug=False, use_reloader=False)

