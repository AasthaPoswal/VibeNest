# import re
# import json

# def extract_json_from_summary(text):
#     # Extract content between first pair of curly braces
#     try:
#         match = re.search(r"\{.*\}", text)
#         if match:
#             json_str = match.group(0)
#             return json.loads(json_str)  # ✅ return as Python dict
#         else:
#             raise ValueError("No JSON object found in summary.")
#     except Exception as e:
#         raise ValueError(f"Failed to extract JSON: {e}")
