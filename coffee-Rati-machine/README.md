Coffee Rating Application ☕

About the Project

Coffee Rating Application is a simple web-based application that allows users to view different coffee items and vote for their favourite coffee.

Whenever a user clicks the Vote button, the vote count increases by one. The updated vote count is stored in an SQLite database and displayed on the frontend.

Technologies Used

- HTML – Creates the application structure.
- CSS – Provides styling and layout.
- JavaScript – Handles voting interactions and updates the frontend.
- Python – Implements backend logic.
- Flask – Handles HTTP requests and backend operations.
- SQLite – Stores coffee details and vote counts.

Features

- Displays a list of coffee items.
- Allows users to vote for their favourite coffee.
- Increases the vote count with every click.
- Updates vote counts without refreshing the page.
- Stores vote counts permanently in SQLite.
- Displays the latest vote counts.
- Simple and responsive user interface.

Project Structure

Coffee-Rating-App/
│
├── app.py
├── coffee.db
│
├── templates/
│   └── index.html
│
└── static/
    ├── style.css
    └── script.js

Note: The "coffee.db" database file is automatically created when the application runs for the first time.

Installation and Setup

1. Clone the Repository

git clone YOUR_GITHUB_REPOSITORY_LINK

2. Open the Project Folder

cd Coffee-Rating-App

3. Install Flask

pip install flask

4. Run the Application

python app.py

For VS Code Droid, you can also use:

python -c "exec(open('app.py').read())"

5. Open in Browser

Visit:

http://127.0.0.1:5000

How to Use

1. Open the Coffee Rating Application.
2. View the available coffee items.
3. Click the Vote button below your favourite coffee.
4. The vote count automatically increases.
5. Vote counts are saved in the SQLite database.
6. Refresh or restart the application to verify saved votes.

Backend Functionality

The Flask application provides the following routes:

Route| Method| Purpose
"/"| GET| Loads the homepage
"/coffees"| GET| Retrieves all coffee items and vote counts
"/vote/<coffee_id>"| POST| Increases the selected coffee's vote count

Database

The application uses an SQLite database named "coffee.db".

It stores:

- Coffee ID
- Coffee name
- Coffee description
- Total vote count

Every vote updates the corresponding coffee item's count in the database.

Project Objective

The main objective of this project is to understand database updates, POST requests, backend logic handling, and communication between frontend and backend.

Author

Developed as an internship project.
