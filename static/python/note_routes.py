from flask import Blueprint, request, redirect

requests_bp = Blueprint("note_routes", __name__)


@requests_bp.route("/save/<int:id>", methods=["POST"])
def save_entry():
    db = get_db()
    content = request.form["content"]
    update_entry(db, id, content)
    return redirect(f"/entry/{id}")
