User Profile Card Generator

About the Project

User Profile Card Generator is a simple web-based application that allows users to create a profile card by entering their name, bio, and profile image URL.

The application sends the entered information to the Python Flask backend using a POST request. The backend processes the data and returns it to the frontend, where a formatted profile card is displayed.

Technologies Used

- HTML – Creates the form structure.
- CSS – Designs and styles the profile card.
- JavaScript – Handles form submission and communication with the backend.
- Python – Processes user information.
- Flask – Handles HTTP requests and backend operations.

Features

- Enter user name.
- Add a short biography.
- Provide a profile image URL.
- Submit form data using a POST request.
- Process data through the Flask backend.
- Display a dynamically generated profile card.
- Responsive and user-friendly interface.

Project Structure

User-Profile-Card/
│
├── app.py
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

cd User-Profile-Card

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

1. Enter your name in the Name field.
2. Write your biography in the Bio field.
3. Enter a publicly accessible image URL.
4. Click the Generate Profile button.
5. View your generated profile card.

Backend Functionality

The Flask backend provides two routes:

- "GET /" – Loads the application homepage.
- "POST /generate-profile" – Receives user details, processes the data, and returns the profile information in JSON format.

Project Objective

The main objective of this project is to understand POST requests, backend data processing, JSON responses, and communication between the frontend and backend.

Author

Developed as an internship project.
