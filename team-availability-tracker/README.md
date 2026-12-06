Team Availability Tracker

Project Description

Team Availability Tracker is a web application that displays a list of team members and their availability status. Users can change their availability using toggle switches. Every change is updated in the SQLite database and reflected immediately on the dashboard.

Technologies Used

- HTML
- CSS
- JavaScript
- Python
- Flask
- SQLite

Features

- Display a list of team members.
- Show each member's name and role.
- Change availability using toggle switches.
- Display Available and Unavailable status.
- Automatically update dashboard counts.
- Save availability changes in an SQLite database.
- Maintain availability status after refreshing the page.

Project Structure

Team-Availability-Tracker/
│
├── app.py
├── team.db
│
├── templates/
│   └── index.html
│
└── static/
    ├── style.css
    └── script.js

Database

SQLite is used to store team member details and availability status.

Table Name: users

Column| Description
id| Unique user ID
name| Team member name
role| Team member role
available| Availability status (1 or 0)

Installation and Setup

1. Clone the repository:

git clone YOUR_GITHUB_REPOSITORY_LINK

2. Open the project folder.

3. Install Flask:

pip install flask

4. Run the application:

python app.py

5. Open your browser and visit:

http://127.0.0.1:5000

How It Works

1. The dashboard fetches team members from the Flask backend.
2. Flask retrieves user details from the SQLite database.
3. Users can change availability using toggle switches.
4. JavaScript sends the updated Boolean value to Flask.
5. Flask updates the availability value in the database.
6. The frontend updates the status and dashboard counts immediately.

API Endpoints

Method| Endpoint| Purpose
GET| "/"| Display dashboard
GET| "/users"| Retrieve team members
POST| "/update-availability/<user_id>"| Update availability

Learning Outcomes

- Understanding Boolean values.
- Working with toggle switches.
- Handling POST and GET requests.
- Updating database records using SQLite.
- Connecting frontend and backend.
- Synchronizing frontend state with database values.
- Implementing conditional rendering using JavaScript.

Author

Your Name
