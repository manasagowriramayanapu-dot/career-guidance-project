from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
import json, os

app = Flask(__name__)
CORS(app)

# JSON files
USER_FILE = "users.json"
RESULT_FILE = "results.json"
FEEDBACK_FILE = "sample.json"
NOTES_FILE = "notes.json"

# Ensure JSON files exist
for file, default in [(USER_FILE, []), (RESULT_FILE, []), (FEEDBACK_FILE, []), (NOTES_FILE, {})]:
    if not os.path.exists(file):
        with open(file, 'w') as f:
            json.dump(default, f, indent=2)

# =========================
# USER FUNCTIONS
# =========================
def read_users():
    try:
        with open(USER_FILE, "r") as f:
            return json.load(f)
    except:
        return []

def write_users(data):
    with open(USER_FILE, "w") as f:
        json.dump(data, f, indent=4)

# =========================
# RESULT FUNCTIONS
# =========================
def read_results():
    try:
        with open(RESULT_FILE, "r") as f:
            return json.load(f)
    except:
        return []

def write_results(data):
    with open(RESULT_FILE, "w") as f:
        json.dump(data, f, indent=4)

# =========================
# ROUTES
# =========================
@app.route('/')
def home():
    return send_from_directory('.', 'index.html')

@app.route('/<path:path>')
def static_files(path):
    return send_from_directory('.', path)

# Register
@app.route('/register', methods=['POST'])
def register():
    data = request.json
    users = read_users()
    for user in users:
        if user['email'] == data['email']:
            return jsonify({"message": "Email already exists"}), 400
    users.append(data)
    write_users(users)
    return jsonify({"message": "Registered successfully"})

# Login
@app.route('/login', methods=['POST'])
def login():
    data = request.json
    users = read_users()
    for user in users:
        if user['email'] == data['email'] and user['password'] == data['password']:
            return jsonify({"message": "Login successful","name": user['name'], "email": user['email']})
    return jsonify({"message": "Invalid credentials"}), 401

# Save notes
@app.route('/save-notes', methods=['POST'])
def save_notes():
    data = request.get_json()
    username = data.get("username")
    note = data.get("note", "")
    datetime_str = data.get("datetime", "")

    if not username or not note:
        return jsonify({"message": "❌ Username or note missing"}), 400

    try:
        with open(NOTES_FILE, "r") as f:
            all_notes = json.load(f)
    except:
        all_notes = {}

    user_notes = all_notes.get(username, [])
    user_notes.append({
        "note": note,
        "datetime": datetime_str
    })
    all_notes[username] = user_notes

    try:
        with open(NOTES_FILE, "w") as f:
            json.dump(all_notes, f, indent=2)
        return jsonify({"message": "✅ Note saved!"})
    except Exception as e:
        return jsonify({"message": "❌ Failed to save note", "error": str(e)}), 500

# Get notes
@app.route('/get-notes/<username>', methods=['GET'])
def get_notes(username):
    try:
        with open(NOTES_FILE, "r") as f:
            all_notes = json.load(f)
        return jsonify({"notes": all_notes.get(username, [])})
    except:
        return jsonify({"notes": []})

if __name__ == '__main__':
    app.run(debug=True)