# @app.route('/submit-profile', methods=['POST'])
# def submit_profile():
#     data = request.get_json()

#     conn = get_connection()
#     cursor = conn.cursor(dictionary=True)

#     # Step 1: Save new profile
#     insert_user = """
#     INSERT INTO user_profiles 
#     (name, sleep_schedule, cleanliness, noise_tolerance, social_level, work_hours, near_window_preference, floor_preference)
#     VALUES (%s, %s, %s, %s, %s, %s, %s, %s)
#     """
#     user_values = (
#         data["name"],
#         data["sleep_schedule"],
#         data["cleanliness"],
#         data["noise_tolerance"],
#         data["social_level"],
#         data["work_hours"],
#         data.get("near_window_preference", False),
#         data.get("floor_preference", None)
#     )
#     cursor.execute(insert_user, user_values)
#     new_profile_id = cursor.lastrowid  # ✅ correct name

#     # ✅ Step 1.5: Link profile_id to user_accounts
#     user_id = data.get("user_id")  # sent from frontend
#     if user_id:
#         cursor.execute("""
#             UPDATE user_accounts
#             SET profile_id = %s
#             WHERE id = %s
#         """, (new_profile_id, user_id))

#     conn.commit()

#     # Step 2: Exclude already matched users (including indirect)
#     cursor.execute("SELECT user_id, matched_with_id FROM match_results")
#     match_rows = cursor.fetchall()

#     matched_ids = set()
#     for row in match_rows:
#         matched_ids.add(row["user_id"])
#         matched_ids.add(row["matched_with_id"])

#     # ✅ Do NOT continue if current user is already matched
#     if new_profile_id in matched_ids:
#         conn.commit()
#         cursor.close()
#         conn.close()
#         return jsonify({
#             "match": "Already matched",
#             "score": "N/A",
#             "reason": "This profile has already been matched earlier.",
#             "assigned_room": "N/A",
#             "note": "You already have a roommate."
#         })

#     # ✅ Fetch all other user_profiles NOT in matched_ids
#     cursor.execute("SELECT * FROM user_profiles WHERE id != %s", (new_profile_id,))
#     all_other_users = cursor.fetchall()
#     eligible_users = [user for user in all_other_users if user["id"] not in matched_ids]

#     # Step 3: Try to find the best unmatched compatible profile
#     best_score = -1
#     best_match = None
#     reason = ""

#     for user in eligible_users:
#         score, explanation = calculate_match_score(data, user)
#         if score > best_score:
#             best_score = score
#             best_match = user
#             reason = explanation

#     # Step 4: Room assignment
#     preferred_window = int(data.get("near_window_preference", 0))
#     preferred_floor = int(data.get("floor_preference", 1))
#     fallback_msg = None

#     # Level 1: Perfect twin match
#     cursor.execute("""
#         SELECT * FROM room_data
#         WHERE available = 1 AND type = 'twin'
#         AND window_side = %s AND floor = %s
#         LIMIT 1
#     """, (preferred_window, preferred_floor))
#     room = cursor.fetchone()

#     # Level 2: Twin room only (relax preference)
#     if not room:
#         cursor.execute("""
#             SELECT * FROM room_data
#             WHERE available = 1 AND type = 'twin'
#             LIMIT 1
#         """)
#         room = cursor.fetchone()
#         fallback_msg = "Preferred room not available. Assigned nearest available twin room."

#     # Level 3: No match found? Then assign single
#     if not room or not best_match:
#         cursor.execute("""
#             SELECT * FROM room_data
#             WHERE available = 1 AND type = 'single'
#             LIMIT 1
#         """)
#         room = cursor.fetchone()
#         fallback_msg = "No suitable roommate found. Assigned a private (single) room."

#     assigned_room = room["room_number"] if room else "N/A"

#     # Step 5: Save match if match found
#     if best_match and best_match["id"] != new_profile_id and room:
#         cursor.execute("""
#             INSERT INTO match_results (user_id, matched_with_id, room_number, score, reason)
#             VALUES (%s, %s, %s, %s, %s)
#         """, (new_profile_id, best_match["id"], assigned_room, best_score, reason))

#     # Step 6: Mark room unavailable
#     if room:
#         cursor.execute("UPDATE room_data SET available = 0 WHERE room_id = %s", (room["room_id"],))

#     conn.commit()
#     cursor.close()
#     conn.close()

#     # Final response
#     return jsonify({
#         "match": best_match["name"] if best_match else "No match",
#         "score": f"{best_score}%" if best_match else "N/A",
#         "reason": reason if best_match else "No suitable profile to match with.",
#         "assigned_room": assigned_room,
#         "note": fallback_msg or "Room matched as per preferences."
#     })

# if __name__ == "__main__":
#    app.run(debug=True)

    # # Step 2: Fetch existing users (excluding the new one)
    # cursor.execute("""
    #     SELECT * FROM user_profiles 
    #     WHERE id != %s
    #     AND id NOT IN (
    #         SELECT user_id FROM match_results
    #         UNION
    #         SELECT matched_with_id FROM match_results
    #     )
    # """, (new_profile_id,))
    # existing_users = cursor.fetchall()

    # # Step 3: Compare and find best match
    # best_score = -1
    # best_match = None
    # reason = ""

    # for user in existing_users:
    #     score, explanation = calculate_match_score(data, user)
    #     if score > best_score:
    #         best_score = score
    #         best_match = user
    #         reason = explanation

    # # 🧠 Step 1: Try matching twin room with exact preferences
    # cursor.execute("""
    #     SELECT * FROM room_data
    #     WHERE available = 1
    #     AND type = 'twin'
    #     AND window_side = %s
    #     AND floor = %s
    #     LIMIT 1
    # """, (int(data.get("near_window_preference", 0)), int(data.get("floor_preference", 1))))
    # room = cursor.fetchone()

    # # 🧠 Step 2: If no exact match, try twin room ignoring window_side or floor
    # if not room:
    #     cursor.execute("""
    #         SELECT * FROM room_data
    #         WHERE available = 1
    #         AND type = 'twin'
    #         LIMIT 1
    #     """)
    #     room = cursor.fetchone()
    #     fallback_msg = "Exact room match unavailable. Assigned nearest available twin room."

    # # 🧠 Step 3: If no twin room, assign single room
    # if not room:
    #     cursor.execute("""
    #         SELECT * FROM room_data
    #         WHERE available = 1
    #         AND type = 'single'
    #         LIMIT 1
    #     """)
    #     room = cursor.fetchone()
    #     fallback_msg = "No matches found. Assigned a private room (single) due to lack of twin room availability."

    # # 🏁 Final room assignment
    # assigned_room = room["room_number"] if room else "N/A"

    # # 🚨 Mark room as unavailable
    # if room:
    #     cursor.execute("UPDATE room_data SET available = 0 WHERE room_id = %s", (room["room_id"],))

    # conn.commit()
    # cursor.close()
    # conn.close()

    # # Step 6: Return result to frontend
    # return jsonify({
    # "match": best_match["name"] if best_match and "name" in best_match else "No match",
    # "score": f"{best_score}%" if best_match else "0%",
    # "reason": reason if best_match else "No suitable match found.",
    # "assigned_room": assigned_room,
    # "note": fallback_msg if 'fallback_msg' in locals() else "Room matched as per preferences."
    # })