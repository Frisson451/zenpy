# routes

Routes can be thought of as potential responses to requests, even the initial `@app.route("/")` is returning a value.
So a route that saves something might look like:
`@app.route("/save")
def save():
with open(file, "w") as file:
file.write text`

## Refactor

Route design rules

- GET = retrieve data
- POST = modify data
- Routes don't contain raw sql
- Routes call functions in models.py (kinda)

Example

```
@app.route("/entry/<int:id>")
def view_entry(id):
entry = get_entry(id)
return render_template("editor.html", entry=entry)
```
