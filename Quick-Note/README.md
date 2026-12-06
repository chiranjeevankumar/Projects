Quick Note Application

About the Project

Quick Note Application is a simple web-based application that allows users to create, view, edit, and delete notes easily.

It is developed using HTML, CSS, JavaScript, Python, Flask, and SQLite database.

Technologies Used

- HTML – Creates the structure of the application.
- CSS – Provides styling and layout.
- JavaScript – Handles user interactions and frontend operations.
- Python – Handles backend functionality.
- Flask – Connects the frontend with the backend.
- SQLite – Stores notes permanently.

Features

- Add new notes with a title and content.
- View all saved notes.
- Edit existing notes.
- Delete unwanted notes.
- Store notes permanently using SQLite.
- Simple and user-friendly interface.

Project Structure

Quick-Note-App/
│
├── app.py
├── notes.db
├── README.md
│
├── templates/
│   └── index.html
│
└── static/
    ├── style.css
    └── script.js

Installation and Setup

1. Clone the Repository

git clone YOUR_GITHUB_REPOSITORY_LINK

2. Open the Project Folder

cd Quick-Note-App

3. Install Flask

pip install flask

4. Run the Application

python app.py

If using VS Code Droid with the Python environment described in this project, you can also start it using:

python -c "exec(open('app.py').read())"

5. Open in Browser

Visit:

http://127.0.0.1:5000

How to Use

1. Enter a note title.
2. Write your note content.
3. Click Add Note to save it.
4. Click Edit to modify an existing note.
5. Click Delete to remove a note.

Database

The application uses SQLite to store notes in the "notes.db" database file. Saved notes remain available after restarting the application.

Author

Developed as an internship project.
