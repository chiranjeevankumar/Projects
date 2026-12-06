
from flask import Flask, render_template, request, jsonify

app = Flask(__name__)


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/generate-profile", methods=["POST"])
def generate_profile():

    data = request.json

    name = data.get("name")
    bio = data.get("bio")
    image = data.get("image")

    profile = {
        "name": name,
        "bio": bio,
        "image": image
    }

    return jsonify(profile)


if __name__ == "__main__":
    app.run(debug=False, use_reloader=False)

