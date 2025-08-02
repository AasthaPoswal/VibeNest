from datetime import datetime
import os
from flask import Flask, make_response, request, jsonify, send_from_directory
from flask_cors import CORS
import mysql
from db_config import get_connection
# from local_extractor import extract_json_from_summary
import bcrypt

app = Flask(__name__)
CORS(app, supports_credentials=True, origins=["http://localhost:3000"])

# CORS(app, origins=['http://localhost:3000'])  # Only allow your frontend origin
# CORS(app, resources={r"/*": {"origins": "http://localhost:3000"}}, supports_credentials=True)
# app = Flask(__name__)
# CORS(app, origins="http://localhost:3000", supports_credentials=True)

# Configure upload folder
UPLOAD_FOLDER = 'uploads/profile_pics'
if not os.path.exists(UPLOAD_FOLDER):
    os.makedirs(UPLOAD_FOLDER)
app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER
ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg'}

def allowed_file(filename):
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

def calculate_match_score(new_user, existing_user):
    score = 0
    explanation = []

    if new_user["sleep_schedule"] == existing_user["sleep_schedule"]:
        score += 30
        explanation.append("same sleep schedule")

    if new_user["cleanliness"] == existing_user["cleanliness"]:
        score += 25
        explanation.append("similar cleanliness")

    if new_user["noise_tolerance"] == existing_user["noise_tolerance"]:
        score += 15
        explanation.append("similar noise tolerance")

    if new_user["social_level"] == existing_user["social_level"]:
        score += 20
        explanation.append("similar social habits")

    if new_user["work_hours"] == existing_user["work_hours"]:
        score += 10
        explanation.append("same work hours")

    return score, ", ".join(explanation)

# Add CORS headers to all responses
@app.after_request
def add_cors_headers(response):
    response.headers["Access-Control-Allow-Origin"] = "http://localhost:3000"
    response.headers["Access-Control-Allow-Credentials"] = "true"
    response.headers["Access-Control-Allow-Headers"] = "Content-Type,Authorization"
    response.headers["Access-Control-Allow-Methods"] = "GET,POST,PUT,DELETE,OPTIONS"
    return response

@app.route('/uploads/profile_pics/<filename>')
def serve_profile_picture(filename):
    return send_from_directory(app.config['UPLOAD_FOLDER'], filename)

@app.route("/")
def home():
    return "Roommate AI backend running (local parser)"

@app.route('/signup', methods=['POST'])
def signup():
    try:
        data = request.get_json()
        print("✅ Received signup data:", data)

        name = data.get("name")
        email = data.get("email")
        password = data.get("password")  # Plaintext (you should hash later)

        if not name or not email or not password:
            return jsonify({"error": "Missing fields"}), 400

        conn = get_connection()
        cursor = conn.cursor(dictionary=True)

        # Check if user already exists
        cursor.execute("SELECT * FROM user_accounts WHERE email = %s", (email,))
        if cursor.fetchone():
            return jsonify({"error": "User already exists"}), 409

        # Hash the password
        hashed_password = bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt()).decode('utf-8')

        # Store hashed password
        cursor.execute("""
            INSERT INTO user_accounts (name, email, password_hash)
            VALUES (%s, %s, %s)
        """, (name, email, hashed_password))
        conn.commit()

        return jsonify({"message": "Signup successful"}), 201

    except Exception as e:
        print("❌ Exception:", e)
        return jsonify({"error": str(e)}), 500

    finally:
        if conn and conn.is_connected():
            cursor.close()
            conn.close()

@app.route('/login', methods=['POST'])
def login():
    try:
        data = request.get_json()
        print("✅ Received login data:", data)

        email = data.get("email") or data.get("username")
        password = data.get("password")

        if not email or not password:
            return jsonify({"error": "Missing email or password"}), 400

        conn = get_connection()
        cursor = conn.cursor(dictionary=True)

        # Check if admin
        cursor.execute("SELECT * FROM admin_users WHERE username = %s", (email,))
        admin_user = cursor.fetchone()

        if admin_user:
            try:
                if bcrypt.checkpw(password.encode('utf-8'), admin_user["password_hash"].encode('utf-8')):
                    return jsonify({
                        "message": "Login successful",
                        "isAdmin": True,
                        "email": admin_user["username"],
                        "name": "Admin",
                        "first_time": admin_user["last_login"] is None
                    }), 200
                else:
                    return jsonify({"error": "Invalid password"}), 401
            except (ValueError, TypeError):
                if admin_user["password_hash"] == password:
                    current_time = datetime.now().strftime('%Y-%m-%d %H:%M:%S')
                    cursor.execute("UPDATE admin_users SET last_login = %s WHERE username = %s", (current_time, email))
                    conn.commit()
                    return jsonify({
                        "message": "Login successful",
                        "isAdmin": True,
                        "email": admin_user["username"],
                        "name": "Admin",
                        "first_time": admin_user["last_login"] is None
                    }), 200
                else:
                    return jsonify({"error": "Invalid password"}), 401

        # Check if regular user
        cursor.execute("SELECT * FROM user_accounts WHERE email = %s", (email,))
        user = cursor.fetchone()

        if not user:
            return jsonify({"error": "User not found"}), 404

        try:
            if bcrypt.checkpw(password.encode('utf-8'), user["password_hash"].encode('utf-8')):
                first_time = user["last_login"] is None
                current_time = datetime.now().strftime('%Y-%m-%d %H:%M:%S')
                cursor.execute("UPDATE user_accounts SET last_login = %s WHERE email = %s", (current_time, email))
                conn.commit()
                return jsonify({
                    "message": "Login successful",
                    "isAdmin": False,
                    "email": user["email"],
                    "name": user["name"],
                    "first_time": first_time
                }), 200
            else:
                return jsonify({"error": "Invalid password"}), 401
        except (ValueError, TypeError):
            if user["password_hash"] == password:
                first_time = user["last_login"] is None
                current_time = datetime.now().strftime('%Y-%m-%d %H:%M:%S')
                cursor.execute("UPDATE user_accounts SET last_login = %s WHERE email = %s", (current_time, email))
                conn.commit()
                return jsonify({
                    "message": "Login successful",
                    "isAdmin": False,
                    "email": user["email"],
                    "name": user["name"],
                    "first_time": first_time
                }), 200
            else:
                return jsonify({"error": "Invalid password"}), 401

    except Exception as e:
        print("❌ Exception in login:", type(e).__name__, str(e))
        return jsonify({"error": str(e)}), 500

    finally:
        if conn and conn.is_connected():
            cursor.close()
            conn.close()

@app.route('/fetch-user-profile', methods=['GET'])
def fetch_user_profile():
    email = request.args.get('email')
    if not email:
        return jsonify({"error": "Missing email parameter"}), 400

    conn = get_connection()
    cursor = conn.cursor(dictionary=True)

    # Get user profile ID from email
    cursor.execute("SELECT id FROM user_profiles WHERE email = %s", (email,))
    user = cursor.fetchone()
    if not user:
        return jsonify({"error": "User profile not found"}), 404

    profile_id = user['id']

    # Now fetch details from user_profile_details
    cursor.execute("""
        SELECT description, profile_picture 
        FROM user_profile_details 
        WHERE user_profile_id = %s
    """, (profile_id,))
    details = cursor.fetchone()

    if not details:
        return jsonify({"description": "", "profile_picture": ""})  # fallback

    return jsonify(details), 200


    # except Exception as e:
    #     print("❌ Exception:", e)
    #     return jsonify({"error": str(e)}), 500

    # finally:
    #     if conn and conn.is_connected():
    #         cursor.close()
    #         conn.close()
            
            
@app.route('/update-profile', methods=['POST', 'OPTIONS'])
def update_profile():
    if request.method == 'OPTIONS':
        response = make_response()
        response.headers['Access-Control-Allow-Origin'] = 'http://localhost:3000'
        response.headers['Access-Control-Allow-Credentials'] = 'true'
        response.headers['Access-Control-Allow-Methods'] = 'POST, OPTIONS'
        response.headers['Access-Control-Allow-Headers'] = 'Content-Type, Authorization, Accept'
        return response

    try:
        email = request.form.get('email')
        description = request.form.get('description')
        file = request.files.get('profile_picture')

        if not email:
            response = make_response(jsonify({"error": "Email is required"}), 400)
            response.headers['Access-Control-Allow-Origin'] = 'http://localhost:3000'
            response.headers['Access-Control-Allow-Credentials'] = 'true'
            return response

        conn = get_connection()
        cursor = conn.cursor(dictionary=True)

        # Fetch user profile ID based on email
        cursor.execute("""
            SELECT up.id 
            FROM user_profiles up
            JOIN user_accounts ua ON up.name = ua.name
            WHERE ua.email = %s
        """, (email,))
        user = cursor.fetchone()

        if not user:
            response = make_response(jsonify({"error": "User not found"}), 404)
            response.headers['Access-Control-Allow-Origin'] = 'http://localhost:3000'
            response.headers['Access-Control-Allow-Credentials'] = 'true'
            return response

        user_profile_id = user['id']

        # Check if a record exists in user_profile_details
        cursor.execute("""
            SELECT id FROM user_profile_details WHERE user_profile_id = %s
        """, (user_profile_id,))
        profile_details = cursor.fetchone()

        update_data = {}
        update_query_parts = []
        update_values = []

        # Handle description update
        if description:
            update_data['description'] = description
            update_query_parts.append("description = %s")
            update_values.append(description)

        # Handle profile picture upload
        profile_picture_path = None
        if file and allowed_file(file.filename):
            timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
            filename = f"{email}_{timestamp}.{file.filename.rsplit('.', 1)[1].lower()}"
            file_path = os.path.join(app.config['UPLOAD_FOLDER'], filename)
            file.save(file_path)
            profile_picture_path = f"/uploads/profile_pics/{filename}"
            update_data['profile_picture'] = profile_picture_path
            update_query_parts.append("profile_picture = %s")
            update_values.append(profile_picture_path)

        if not update_query_parts:
            response = make_response(jsonify({"error": "No valid data provided to update"}), 400)
            response.headers['Access-Control-Allow-Origin'] = 'http://localhost:3000'
            response.headers['Access-Control-Allow-Credentials'] = 'true'
            return response

        if profile_details:
            # Update existing record in user_profile_details
            update_query = f"""
                UPDATE user_profile_details 
                SET {', '.join(update_query_parts)}
                WHERE user_profile_id = %s
            """
            update_values.append(user_profile_id)
            cursor.execute(update_query, update_values)
        else:
            # Insert new record in user_profile_details
            insert_query = """
                INSERT INTO user_profile_details (user_profile_id, description, profile_picture)
                VALUES (%s, %s, %s)
            """
            cursor.execute(insert_query, (user_profile_id, description or "I am a night owl who loves a clean space!", profile_picture_path))

        conn.commit()

        response = make_response(jsonify({
            "message": "Profile updated successfully",
            "description": description,
            "profile_picture": profile_picture_path
        }), 200)
        response.headers['Access-Control-Allow-Origin'] = 'http://localhost:3000'
        response.headers['Access-Control-Allow-Credentials'] = 'true'
        return response

    except Exception as e:
        print("❌ Exception in update_profile:", type(e)._name_, str(e))
        response = make_response(jsonify({"error": str(e)}), 500)
        response.headers['Access-Control-Allow-Origin'] = 'http://localhost:3000'
        response.headers['Access-Control-Allow-Credentials'] = 'true'
        return response

    finally:
        if conn and conn.is_connected():
            cursor.close()
            conn.close()

@app.route('/fetch-match-results', methods=['GET'])
def fetch_match_results():
    try:
        conn = get_connection()
        cursor = conn.cursor(dictionary=True)

        cursor.execute("""
            SELECT mr.id, up1.name AS student_name, up2.name AS partner_name, 
                   mr.room_number, mr.score AS match_score
            FROM match_results mr
            JOIN user_profiles up1 ON mr.user_id = up1.id
            JOIN user_profiles up2 ON mr.matched_with_id = up2.id
        """)
        results = cursor.fetchall()

        return jsonify(results), 200

    except Exception as e:
        print("❌ Exception:", e)
        return jsonify({"error": str(e)}), 500

    finally:
        if conn and conn.is_connected():
            cursor.close()
            conn.close()

@app.route('/fetch-stats', methods=['GET'])
def fetch_stats():
    try:
        conn = get_connection()
        cursor = conn.cursor(dictionary=True)

        cursor.execute("SELECT COUNT(*) AS total_rooms FROM room_data")
        total_rooms = cursor.fetchone()['total_rooms']

        cursor.execute("SELECT COUNT(*) AS available_rooms FROM room_data WHERE available = TRUE")
        available_rooms = cursor.fetchone()['available_rooms']

        cursor.execute("SELECT COUNT(DISTINCT user_id) AS students_allotted FROM match_results")
        students_allotted = cursor.fetchone()['students_allotted']

        return jsonify({
            "total_rooms": total_rooms,
            "available_rooms": available_rooms,
            "students_allotted": students_allotted
        }), 200

    except Exception as e:
        print("❌ Exception:", e)
        return jsonify({"error": str(e)}), 500

    finally:
        if conn and conn.is_connected():
            cursor.close()
            conn.close()

@app.route('/fetch-room-data', methods=['GET'])
def fetch_room_data():
    try:
        conn = get_connection()
        cursor = conn.cursor(dictionary=True)

        cursor.execute("""
            SELECT room_number, type, floor, window_side, available
            FROM room_data
        """)
        rooms = cursor.fetchall()

        return jsonify(rooms), 200

    except Exception as e:
        print("❌ Exception:", e)
        return jsonify({"error": str(e)}), 500

    finally:
        if conn and conn.is_connected():
            cursor.close()
            conn.close()

@app.route('/logout', methods=['POST'])
def logout():
    return jsonify({"message": "Logout successful"}), 200

@app.route('/available-floors', methods=['GET'])
def available_floors():
    try:
        conn = get_connection()
        cursor = conn.cursor(dictionary=True)

        cursor.execute("""
            SELECT DISTINCT floor 
            FROM room_data 
            WHERE available = 1 
            ORDER BY floor ASC
        """)
        floors = [row['floor'] for row in cursor.fetchall()]

        return jsonify({"floors": floors})

    except Exception as e:
        print("❌ Error fetching available floors:", e)
        return jsonify({"error": str(e)}), 500

    finally:
        if conn and conn.is_connected():
            cursor.close()
            conn.close()

@app.route('/webhook-agent-data', methods=['POST'])
def webhook_agent_data():
    try:
        data = request.get_json()
        print("📩 Raw Webhook Data:", data)

        call_report = data.get("call_report", {})
        extracted = call_report.get("extracted_variables", {})

        # Normalize keys
        extracted_json = {
            "name": extracted.get("name", "").strip(),
            "sleep_schedule": extracted.get("sleep_schedule", "").strip().lower().replace(" ", "_"),
            "cleanliness": extracted.get("cleanliness", "").strip().lower(),
            "noise_tolerance": extracted.get("noise_tolerance", "").strip().lower(),
            "social_level": extracted.get("social_level", "").strip().lower(),
            "work_hours": extracted.get("work_hours", "").strip().lower()
        }

        print("✅ Extracted from structured variables:", extracted_json)

        # Validate essential fields
        if not all(extracted_json.values()):
            return jsonify({"error": "Missing fields in structured extraction", "data": extracted_json}), 400

        # Optional fields — default fallback
        near_window = 0
        floor = 1
        wants_roommate = 1

        conn = get_connection()
        cursor = conn.cursor(dictionary=True)

        cursor.execute("""
            INSERT INTO user_profiles 
            (name, sleep_schedule, cleanliness, noise_tolerance, social_level, work_hours, near_window_preference, floor_preference, wants_roommate)
            VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s)
        """, (
            extracted_json["name"], extracted_json["sleep_schedule"],
            extracted_json["cleanliness"], extracted_json["noise_tolerance"],
            extracted_json["social_level"], extracted_json["work_hours"],
            near_window, floor, wants_roommate
        ))
        
        user_id = cursor.lastrowid  # ✅ capture the new ID before closing

        conn.commit()
        cursor.close()
        conn.close()

        return jsonify({
            "message": "✅ Data inserted successfully",
            "user_id": user_id,
            "data": extracted_json
        }), 200
    
    except Exception as e:
        print("❌ Webhook Error:", e)
        return jsonify({"error": str(e)}), 500
  
def assign_match(profile_id, preferences):
    conn = get_connection()
    cursor = conn.cursor(dictionary=True)

    # Match skipping check
    cursor.execute("SELECT user_id, matched_with_id FROM match_results")
    match_rows = cursor.fetchall()
    matched_ids = {row["user_id"] for row in match_rows}.union({row["matched_with_id"] for row in match_rows if row["matched_with_id"]})
    if profile_id in matched_ids:
        return {
            "match": "Already matched", "score": "N/A",
            "reason": "This profile has already been matched earlier.",
            "assigned_room": "N/A",
            "note": "You already have a roommate."
        }
        # Step: Get this user's dealbreakers
    cursor.execute("SELECT dealbreaker_type, description FROM user_dealbreakers WHERE user_profile_id = %s", (profile_id,))
    dealbreakers = cursor.fetchall()
    dealbreaker_types = {d["dealbreaker_type"] for d in dealbreakers}
    dealbreaker_custom_texts = {d["description"].lower() for d in dealbreakers if d["dealbreaker_type"] == "custom"}

    cursor.execute("SELECT * FROM user_profiles WHERE id = %s", (profile_id,))
    this_user = cursor.fetchone()

    if not this_user:
        return {"error": "Profile not found"}

    wants_roommate = int(preferences.get("wants_roommate", this_user["wants_roommate"]))
    preferred_window = int(preferences.get("near_window", this_user["near_window_preference"]))
    preferred_floor = int(preferences.get("floor", this_user["floor_preference"]))
    
    if wants_roommate == 0:
        cursor.execute("SELECT * FROM room_data WHERE available = 1 AND type = 'single' LIMIT 1")
        room = cursor.fetchone()
        assigned_room = room["room_number"] if room else "N/A"

        if room:
            cursor.execute("""
                INSERT INTO match_results (user_id, matched_with_id, room_number, score, reason)
                VALUES (%s, %s, %s, %s, %s)
            """, (profile_id, None, assigned_room, 0, "User preferred no roommate. Assigned single room."))
            cursor.execute("UPDATE room_data SET available = 0 WHERE room_id = %s", (room["room_id"],))
            conn.commit()

        cursor.close()
        conn.close()
        return {
            "match": "No roommate (as requested)",
            "score": "N/A",
            "reason": "User opted for a single room.",
            "assigned_room": assigned_room,
            "note": "You chose not to have a roommate."
        }

    best_match = None
    best_score = -1
    reason = ""
    cursor.execute("SELECT * FROM user_profiles WHERE id != %s AND wants_roommate = 1", (profile_id,))
    all_users = cursor.fetchall()
    eligible_users = []
    for u in all_users:
        if u["id"] == profile_id or u["id"] in matched_ids:
            continue

        # Check for standard dealbreakers
        conflict = False
        if "nonveg" in dealbreaker_types and u.get("diet", "").lower() == "nonveg":
            conflict = True
        if "smoker" in dealbreaker_types and u.get("smoking", "").lower() == "yes":
            conflict = True
        if "alcohol" in dealbreaker_types and u.get("alcohol", "").lower() == "yes":
            conflict = True
        if "noisy" in dealbreaker_types and u.get("noise_tolerance", "").lower() == "high":
            conflict = True
    # If custom_reason mentions "no pets" and the other user has pets (hypothetical):
        if any(custom in u.get("description", "").lower() for custom in dealbreaker_custom_texts):
            conflict = True
        # You can later match custom text against `description` or other fields
        if not conflict:
            eligible_users.append(u)

    # eligible_users = [u for u in all_users if u["id"] not in matched_ids and u["wants_roommate"] == 1]

    for user in eligible_users:
        if user["id"] == this_user["id"]:
            continue 
        score, explanation = calculate_match_score(this_user, user)
        if score > best_score:
            best_score = score
            best_match = user
            reason = explanation

    fallback_msg = None
    room = None

    if best_match:
        cursor.execute("""
            SELECT * FROM room_data
            WHERE available = 1 AND type = 'twin' AND window_side = %s AND floor = %s
            LIMIT 1
        """, (preferred_window, preferred_floor))
        room = cursor.fetchone()

        if not room:
            cursor.execute("SELECT * FROM room_data WHERE available = 1 AND type = 'twin' LIMIT 1")
            room = cursor.fetchone()
            fallback_msg = "Preferred twin room not available. Assigned nearest available twin room."

    if not best_match or not room:
        cursor.execute("SELECT * FROM room_data WHERE available = 1 AND type = 'single' LIMIT 1")
        room = cursor.fetchone()
        fallback_msg = "No match or twin room found. Assigned a single room."

    assigned_room = room["room_number"] if room else "N/A"

    if best_match and room:
        cursor.execute("""
            INSERT INTO match_results (user_id, matched_with_id, room_number, score, reason)
            VALUES (%s, %s, %s, %s, %s)
        """, (profile_id, best_match["id"], assigned_room, best_score, reason))
    elif room:
        cursor.execute("""
            INSERT INTO match_results (user_id, matched_with_id, room_number, score, reason)
            VALUES (%s, %s, %s, %s, %s)
        """, (profile_id, None, assigned_room, 0, "No roommate assigned. Given single room."))

    if room:
        cursor.execute("UPDATE room_data SET available = 0 WHERE room_id = %s", (room["room_id"],))

    conn.commit()
    cursor.close()
    conn.close()

    return {
        "match": best_match["name"] if best_match else "No match",
        "score": f"{best_score}%" if best_match else "N/A",
        "reason": reason if best_match else "No suitable profile to match with.",
        "assigned_room": assigned_room,
        "note": fallback_msg or "Room matched as per preferences."
    }

@app.route('/is-profile-ready/<int:user_id>', methods=['GET'])
def is_profile_ready(user_id):
    try:
        conn = get_connection()
        cursor = conn.cursor(dictionary=True)
        cursor.execute("SELECT * FROM user_profiles WHERE id = %s", (user_id,))
        profile = cursor.fetchone()
        if profile and all([profile['name'], profile['sleep_schedule'], profile['cleanliness'],
                            profile['noise_tolerance'], profile['social_level'], profile['work_hours']]):
            return jsonify({"ready": True})
        else:
            return jsonify({"ready": False})
    except Exception as e:
        return jsonify({"error": str(e)}), 500
    finally:
        if conn and conn.is_connected():
            cursor.close()
            conn.close()

@app.route('/submit-dealbreakers', methods=['POST'])
def submit_dealbreakers():
    data = request.get_json()
    user_id = data.get("user_id")
    selected = data.get("dealbreakers", [])
    custom = data.get("custom_dealbreaker", "").strip()

    if not user_id:
        return jsonify({"error": "Missing user ID"}), 400

    conn = get_connection()
    cursor = conn.cursor()

    for db_type in selected:
        cursor.execute(
            "INSERT INTO user_dealbreakers (user_profile_id, dealbreaker_type, description) VALUES (%s, %s, %s)",
            (user_id, db_type, db_type)
        )

    if custom:
        cursor.execute(
            "INSERT INTO user_dealbreakers (user_profile_id, dealbreaker_type, description) VALUES (%s, %s, %s)",
            (user_id, "custom", custom)
        )

    conn.commit()
    cursor.close()
    conn.close()
    return jsonify({"message": "Dealbreakers saved successfully."})


@app.route("/submit-preferences", methods=["POST"])
def submit_preferences():
    try:
        data = request.get_json()
        print("📬 Form Preferences Received:", data)

        user_id = data.get("user_id")
        if not user_id:
            return jsonify({"error": "Missing user ID"}), 400

        near_window = int(data.get("near_window_preference", 0))
        floor = int(data.get("floor_preference", 1))
        wants_roommate = int(data.get("wants_roommate", 1))

        # ✅ Get dealbreaker info from request
        dealbreakers = data.get("dealbreakers", [])
        custom_reason = data.get("custom_reason", "")

        conn = get_connection()
        cursor = conn.cursor(dictionary=True)

        # ✅ Clear and re-insert dealbreakers
        cursor.execute("DELETE FROM user_dealbreakers WHERE user_profile_id = %s", (user_id,))
        for db in dealbreakers:
            cursor.execute("""
                INSERT INTO user_dealbreakers (user_profile_id, dealbreaker_type, description)
                VALUES (%s, %s, %s)
            """, (user_id, db, custom_reason if db == 'custom' else ""))

        # ✅ Update the user's optional fields
        cursor.execute("""
            UPDATE user_profiles
            SET near_window_preference = %s,
                floor_preference = %s,
                wants_roommate = %s
            WHERE id = %s
        """, (near_window, floor, wants_roommate, user_id))
        conn.commit()

        # ✅ Trigger matchmaking
        match_result = assign_match(user_id, {
            "near_window": near_window,
            "floor": floor,
            "wants_roommate": wants_roommate
        })
        return {'message': 'Preferences received successfully'}, 200
    except Exception as e:
        print("❌ Submit preference error:", e)
        return jsonify({"error": str(e)}), 500

    finally:
        if conn and conn.is_connected():
            cursor.close()
            conn.close()

@app.route('/latest-user-id', methods=['GET'])
def latest_user_id():
    try:
        conn = get_connection()
        cursor = conn.cursor(dictionary=True)
        cursor.execute("SELECT id FROM user_profiles ORDER BY id DESC LIMIT 1")
        row = cursor.fetchone()
        return jsonify({"user_id": row["id"] if row else None})
    except Exception as e:
        print("❌ Error fetching latest user ID:", e)
        return jsonify({"error": str(e)}), 500
    finally:
        if conn and conn.is_connected():
            cursor.close()
            conn.close()

if __name__ == "__main__":
    app.run(debug=True)
