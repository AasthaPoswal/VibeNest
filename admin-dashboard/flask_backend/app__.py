# @app.route("/submit-profile", methods=["POST"])
# def submit_profile():
#     data = request.get_json()
#     conn = get_connection()
#     cursor = conn.cursor(dictionary=True)

#     insert_user = """
#         INSERT INTO user_profiles 
#         (name, sleep_schedule, cleanliness, noise_tolerance, social_level, work_hours, near_window_preference, floor_preference, wants_roommate)
#         VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s)
#     """
#     user_values = (
#         data["name"], data["sleep_schedule"], data["cleanliness"], data["noise_tolerance"],
#         data["social_level"], data["work_hours"],
#         data.get("near_window_preference", 0), data.get("floor_preference", 1), data.get("wants_roommate", 1)
#     )
#     cursor.execute(insert_user, user_values)
#     new_profile_id = cursor.lastrowid

#     user_id = data.get("user_id")
#     if user_id:
#         cursor.execute("UPDATE user_accounts SET profile_id = %s WHERE id = %s", (new_profile_id, user_id))
#     conn.commit()

#     wants_roommate = int(data.get("wants_roommate", 1))
#     if wants_roommate == 0:
#         cursor.execute("SELECT * FROM room_data WHERE available = 1 AND type = 'single' LIMIT 1")
#         room = cursor.fetchone()
#         assigned_room = room["room_number"] if room else "N/A"

#         if room:
#             cursor.execute("""
#                 INSERT INTO match_results (user_id, matched_with_id, room_number, score, reason)
#                 VALUES (%s, %s, %s, %s, %s)
#             """, (new_profile_id, None, assigned_room, 0, "User preferred no roommate. Assigned single room."))
#             cursor.execute("UPDATE room_data SET available = 0 WHERE room_id = %s", (room["room_id"],))
#             conn.commit()

#         cursor.close()
#         conn.close()
#         return jsonify({
#             "match": "No roommate (as requested)",
#             "score": "N/A",
#             "reason": "User opted for a single room.",
#             "assigned_room": assigned_room,
#             "note": "You chose not to have a roommate."
#         })

#     cursor.execute("SELECT user_id, matched_with_id FROM match_results")
#     match_rows = cursor.fetchall()
#     matched_ids = {row["user_id"] for row in match_rows}.union({row["matched_with_id"] for row in match_rows if row["matched_with_id"]})

#     if new_profile_id in matched_ids:
#         cursor.close()
#         conn.close()
#         return jsonify({
#             "match": "Already matched", "score": "N/A",
#             "reason": "This profile has already been matched earlier.",
#             "assigned_room": "N/A",
#             "note": "You already have a roommate."
#         })

#     best_match = None
#     best_score = -1
#     reason = ""
#     cursor.execute("SELECT * FROM user_profiles WHERE id != %s", (new_profile_id,))
#     all_users = cursor.fetchall()
#     eligible_users = [u for u in all_users if u["id"] not in matched_ids and u["wants_roommate"] == 1]

#     for user in eligible_users:
#         score, explanation = calculate_match_score(data, user)
#         if score > best_score:
#             best_score = score
#             best_match = user
#             reason = explanation

#     preferred_window = int(data.get("near_window_preference", 0))
#     preferred_floor = int(data.get("floor_preference", 1))
#     fallback_msg = None
#     room = None

#     if best_match:
#         cursor.execute("""
#             SELECT * FROM room_data
#             WHERE available = 1 AND type = 'twin' AND window_side = %s AND floor = %s
#             LIMIT 1
#         """, (preferred_window, preferred_floor))
#         room = cursor.fetchone()

#         if not room:
#             cursor.execute("SELECT * FROM room_data WHERE available = 1 AND type = 'twin' LIMIT 1")
#             room = cursor.fetchone()
#             fallback_msg = "Preferred twin room not available. Assigned nearest available twin room."

#     if not best_match or not room:
#         cursor.execute("SELECT * FROM room_data WHERE available = 1 AND type = 'single' LIMIT 1")
#         room = cursor.fetchone()
#         fallback_msg = "No match or twin room found. Assigned a single room."

#     assigned_room = room["room_number"] if room else "N/A"

#     if best_match and room:
#         cursor.execute("""
#             INSERT INTO match_results (user_id, matched_with_id, room_number, score, reason)
#             VALUES (%s, %s, %s, %s, %s)
#         """, (new_profile_id, best_match["id"], assigned_room, best_score, reason))
#     elif room:
#         cursor.execute("""
#             INSERT INTO match_results (user_id, matched_with_id, room_number, score, reason)
#             VALUES (%s, %s, %s, %s, %s)
#         """, (new_profile_id, None, assigned_room, 0, "No roommate assigned. Given single room."))

#     if room:
#         cursor.execute("UPDATE room_data SET available = 0 WHERE room_id = %s", (room["room_id"],))

#     conn.commit()
#     cursor.close()
#     conn.close()

#     return jsonify({
#         "match": best_match["name"] if best_match else "No match",
#         "score": f"{best_score}%" if best_match else "N/A",
#         "reason": reason if best_match else "No suitable profile to match with.",
#         "assigned_room": assigned_room,
#         "note": fallback_msg or "Room matched as per preferences."
#     })

# if __name__ == "__main__":
#     app.run(debug=True)


# @app.route('/submit-profile', methods=['POST'])
# def submit_profile():
#     data = request.get_json()

#     conn = get_connection()
#     cursor = conn.cursor(dictionary=True)

#     insert_user = """
#     INSERT INTO user_profiles 
#     (name, sleep_schedule, cleanliness, noise_tolerance, social_level, work_hours, near_window_preference, floor_preference, wants_roommate)
#     VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s)
#     """
#     user_values = (
#         data["name"],
#         data["sleep_schedule"],
#         data["cleanliness"],
#         data["noise_tolerance"],
#         data["social_level"],
#         data["work_hours"],
#         data.get("near_window_preference", 0),
#         data.get("floor_preference", 1),
#         data.get("wants_roommate", 1)
#     )
#     cursor.execute(insert_user, user_values)
#     new_profile_id = cursor.lastrowid

#     user_id = data.get("user_id")
#     if user_id:
#         cursor.execute("""UPDATE user_accounts SET profile_id = %sWHERE id = %s""", (new_profile_id, user_id))
#     conn.commit()

#     cursor.execute("SELECT user_id, matched_with_id FROM match_results")
#     match_rows = cursor.fetchall()
#     matched_ids = {row["user_id"] for row in match_rows}.union({row["matched_with_id"] for row in match_rows})

#     if new_profile_id in matched_ids:
#         cursor.close()
#         conn.close()
#         return jsonify({
#             "match": "Already matched",
#             "score": "N/A",
#             "reason": "This profile has already been matched earlier.",
#             "assigned_room": "N/A",
#             "note": "You already have a roommate."
#         })

#     best_match = None
#     best_score = -1
#     reason = ""

#     if data.get("wants_roommate", 1):
#         cursor.execute("SELECT * FROM user_profiles WHERE id != %s", (new_profile_id,))
#         all_users = cursor.fetchall()
#         eligible_users = [u for u in all_users if u["id"] not in matched_ids and u["wants_roommate"] == 1]

#         for user in eligible_users:
#             score, explanation = calculate_match_score(data, user)
#             if score > best_score:
#                 best_score = score
#                 best_match = user
#                 reason = explanation

#     preferred_window = int(data.get("near_window_preference", 0))
#     preferred_floor = int(data.get("floor_preference", 1))
#     fallback_msg = None

#     room = None

#     if best_match:
#         cursor.execute("""
#             SELECT * FROM room_data
#             WHERE available = 1 AND type = 'twin'
#             AND window_side = %s AND floor = %s
#             LIMIT 1
#         """, (preferred_window, preferred_floor))
#         room = cursor.fetchone()

#         if not room:
#             cursor.execute("""
#                 SELECT * FROM room_data
#                 WHERE available = 1 AND type = 'twin'
#                 LIMIT 1
#             """)
#             room = cursor.fetchone()
#             fallback_msg = "Preferred twin room not available. Assigned nearest available twin room."

#     if not room:
#         cursor.execute("""
#             SELECT * FROM room_data
#             WHERE available = 1 AND type = 'single'
#             LIMIT 1
#         """)
#         room = cursor.fetchone()
#         fallback_msg = "No match or twin room found. Assigned a single room."
#     elif int(data.get("wants_roommate", 1)) == 0 and room:
#         cursor.execute("""
#             INSERT INTO match_results (user_id, matched_with_id, room_number, score, reason)
#             VALUES (%s, NULL, %s, %s, %s)
#         """, (user_id, assigned_room, 0, "User preferred no roommate. Assigned single room."))

#     assigned_room = room["room_number"] if room else "N/A"

#     if best_match and room:
#         cursor.execute("""
#             INSERT INTO match_results (user_id, matched_with_id, room_number, score, reason)
#             VALUES (%s, %s, %s, %s, %s)
#         """, (new_profile_id, best_match["id"], assigned_room, best_score, reason))

#     elif int(data.get("wants_roommate", 1)) == 0 and room:
#         cursor.execute("""
#             INSERT INTO match_results (user_id, matched_with_id, room_number, score, reason)
#             VALUES (%s, NULL, %s, %s, %s)
#         """, (user_id, assigned_room, 0, "User preferred no roommate. Assigned single room."))

#     if room:
#         cursor.execute("UPDATE room_data SET available = 0 WHERE room_id = %s", (room["room_id"],))

#     conn.commit()
#     cursor.close()
#     conn.close()

#     return jsonify({
#         "match": best_match["name"] if best_match else "No match",
#         "score": f"{best_score}%" if best_match else "N/A",
#         "reason": reason if best_match else "No suitable profile to match with.",
#         "assigned_room": assigned_room,
#         "note": fallback_msg or "Room matched as per preferences."
#     })

# if __name__ == "__main__":
#     app.run(debug=True)






# @app.route("/extract-summary", methods=["POST"])
# def extract_summary():
#     data = request.get_json()
#     summary = data.get("summary")

#     if not summary:
#         return jsonify({"error": "No summary provided"}), 400

#     try:
#         extracted = extract_json_from_summary(summary)
#         return jsonify({"success": True, "data": extracted})
#     except Exception as e:
#         return jsonify({"success": False, "error": str(e)}), 500

# @app.route('/webhook-agent-data', methods=['POST'])
# def webhook_agent_data():
#     try:
#         data = request.get_json()
#         print("📩 Raw Webhook Data:", data)

#         bot_response = data.get("bot_response") or ""

#         # Step 1: Try extracting JSON directly from the first {...} block
#         # try:
#         #     match = re.search(r"\{(?:[^{}]|(?R))*\}", bot_response, re.DOTALL)
#         #     if not match:
#         #         raise ValueError("JSON block not found")

#         #     json_str = match.group(0)
#         #     extracted_json = json.loads(json_str)
#         #     print("✅ Extracted JSON block:", extracted_json)

#         # Step 1: Try extracting JSON from text block
#         try:
#             json_start = bot_response.find("{")
#             json_end = bot_response.rfind("}") + 1

#             if json_start == -1 or json_end == -1 or json_end <= json_start:
#                 raise ValueError("JSON block not found")

#             json_str = bot_response[json_start:json_end]
#             extracted_json = json.loads(json_str)
#             print("✅ Extracted JSON block:", extracted_json)

#         except Exception as e:
#             print("⚠ JSON extraction failed:", e)
#             print("📝 Trying fallback regex extraction...")

#             extracted_json = {}
#             fields = {
#                 "name": r"-\s*Name:\s*(.*)",
#                 "sleep_schedule": r"-\s*Sleep Schedule:\s*(.*)",
#                 "cleanliness": r"-\s*Cleanliness:\s*(.*)",
#                 "noise_tolerance": r"-\s*Noise Tolerance:\s*(.*)",
#                 "social_level": r"-\s*Social Level:\s*(.*)",
#                 "work_hours": r"-\s*Work Hours:\s*(.*)",
#             }

#             for key, pattern in fields.items():
#                 match = re.search(pattern, bot_response, re.IGNORECASE)
#                 extracted_json[key] = match.group(1).strip() if match else None

#             print("📄 Extracted JSON via fallback:", extracted_json)

#         # Step 2: Validate fields
#         name = extracted_json.get("name")
#         sleep_schedule = extracted_json.get("sleep_schedule")
#         cleanliness = extracted_json.get("cleanliness")
#         noise_tolerance = extracted_json.get("noise_tolerance")
#         social_level = extracted_json.get("social_level")
#         work_hours = extracted_json.get("work_hours")

#         required = [name, sleep_schedule, cleanliness, noise_tolerance, social_level, work_hours]
#         if not all(required):
#             return jsonify({"error": "Missing fields in extracted summary", "data": extracted_json}), 400

#         # Step 3: Insert into database
#         near_window = 0
#         floor = 1
#         wants_roommate = 1

#         conn = get_connection()
#         cursor = conn.cursor(dictionary=True)

#         cursor.execute("""
#             INSERT INTO user_profiles 
#             (name, sleep_schedule, cleanliness, noise_tolerance, social_level, work_hours, near_window_preference, floor_preference, wants_roommate)
#             VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s)
#         """, (name, sleep_schedule, cleanliness, noise_tolerance, social_level, work_hours, near_window, floor, wants_roommate))
        
#         conn.commit()
#         cursor.close()
#         conn.close()

#         return jsonify({"message": "✅ Data inserted successfully", "data": extracted_json}), 200

#     except Exception as e:
#         print("❌ Webhook Error:", e)
#         return jsonify({"error": str(e)}), 500
    
# @app.route("/submit-preferences", methods=["POST"])
# def submit_preferences():
#     try:
#         data = request.get_json()
#         conn = get_connection()
#         cursor = conn.cursor(dictionary=True)

#         user_id = data.get("user_id")
#         floor = int(data.get("floor_preference", 1))
#         window = int(data.get("near_window_preference", 0))
#         wants_roommate = int(data.get("wants_roommate", 1))

#         if not user_id:
#             return jsonify({"error": "Missing user_id"}), 400

#         # Get the user's profile_id
#         cursor.execute("SELECT profile_id FROM user_accounts WHERE id = %s", (user_id,))
#         row = cursor.fetchone()

#         if not row or not row["profile_id"]:
#             return jsonify({"error": "No profile linked for this user"}), 404

#         profile_id = row["profile_id"]

#         # Update profile with new form data
#         cursor.execute("""
#             UPDATE user_profiles
#             SET floor_preference = %s,
#                 near_window_preference = %s,
#                 wants_roommate = %s
#             WHERE id = %s
#         """, (floor, window, wants_roommate, profile_id))

#         conn.commit()

#         # ✅ Reuse the matchmaking logic
#         # Just POST to /submit-profile with full data OR manually run logic if you split it out
#         cursor.close()
#         conn.close()

#         # ⏩ Proceed to match now
#         match_result = assign_match(profile_id, {
#             "floor_preference": floor,
#             "near_window_preference": window,
#             "wants_roommate": wants_roommate
#         })
#         return jsonify(match_result), 200

#     except Exception as e:
#         print("❌ submit-preferences error:", e)
# 







