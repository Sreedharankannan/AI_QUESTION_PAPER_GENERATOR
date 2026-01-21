from flask import Blueprint, request, jsonify
import os
import google.generativeai as genai

generate_bp = Blueprint('generate_bp', __name__)

# Load Gemini API key from environment variable or directly set (development only)
genai.configure(api_key="AIzaSyAyjZ1FtWM4cCPAHefg1pEZYhatySfUlMY")

# Initialize Gemini model (you can use any supported one)
model = genai.GenerativeModel('gemini-2.0-flash')

@generate_bp.route('/generate-questions-from-content', methods=['POST'])
def generate_questions_from_content():
    data = request.get_json()

    username = data.get('username')
    qtype = data.get('type')  # "subjective" or "objective"
    num_questions = data.get('num_questions')
    content = data.get('content')

    if not content or not num_questions or not qtype:
        return jsonify({"success": False, "message": "Missing required fields"}), 400

    try:
        num_questions = int(num_questions)
        if num_questions <= 0:
            raise ValueError
    except ValueError:
        return jsonify({"success": False, "message": "Invalid number of questions"}), 400

    # Prompt based on question type
    if qtype == "objective":
        prompt = f"""
You are an expert exam question designer. Based on the following content, generate {num_questions} objective multiple-choice questions (MCQs).

Each question should have:
- A question
- Four options labeled A, B, C, D
- Indicate the correct answer at the end like: Answer: A

Content:
{content}

Format the questions as:
1. Question text?
   A. Option 1
   B. Option 2
   C. Option 3
   D. Option 4
   Answer: A
"""
    else:  # subjective
        prompt = f"""
You are an expert educator. Based on the following content, generate {num_questions} subjective questions:

Content:
{content}

Please list the questions clearly and number them.
"""

    try:
        response = model.generate_content(prompt)
        generated_text = response.text

        # Split questions by line and strip
        questions = [q.strip() for q in generated_text.strip().split('\n') if q.strip()]
        return jsonify({"success": True, "questions": questions})

    except Exception as e:
        print("Gemini API Error:", e)
        return jsonify({"success": False, "message": "Failed to generate questions"}), 500
