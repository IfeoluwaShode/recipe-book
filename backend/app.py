from pathlib import Path

from dotenv import load_dotenv
from flask import Flask, redirect, render_template, request, url_for
from flask_sqlalchemy import SQLAlchemy
import os

BASE_DIR = Path(__file__).resolve().parent.parent
load_dotenv(BASE_DIR / ".env")

app = Flask(
    __name__,
    template_folder=str(BASE_DIR / "pages"),
    static_folder=str(BASE_DIR),
    static_url_path="",
)
app.config["SECRET_KEY"] = os.getenv("FLASK_SECRET_KEY", "dev-secret-change-me")
app.config["SQLALCHEMY_DATABASE_URI"] = f"sqlite:///{BASE_DIR / 'backend' / 'recipes.db'}"
db = SQLAlchemy(app)


@app.before_request
def before_request():
    if not db.engine.dialect.has_table(db.engine, "recipe"):
        db.create_all()


class Recipe(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(255), nullable=False)
    ingredients = db.Column(db.Text, nullable=False)
    instructions = db.Column(db.Text, nullable=False)


@app.route("/")
def home():
    return redirect("/index.html")


@app.route("/upload", methods=["GET", "POST"])
def upload_recipe():
    if request.method == "POST":
        title = request.form["title"]
        ingredients = request.form["ingredients"]
        instructions = request.form["instructions"]

        new_recipe = Recipe(title=title, ingredients=ingredients, instructions=instructions)
        db.session.add(new_recipe)
        db.session.commit()

        return redirect(url_for("upload_recipe"))

    return render_template("upload.html")


if __name__ == "__main__":
    app.run(debug=True)
