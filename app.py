from flask import Flask, render_template, request
from note_routes.py import requests_bp

app = Flask(__name__)

app.register_blueprint(requests_bp)


@app.route("/")
def Home():
    return render_template("index.html")
