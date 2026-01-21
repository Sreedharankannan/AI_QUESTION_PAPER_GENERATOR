from flask import Blueprint, request, jsonify
import mysql.connector
from db_config import get_db_connection
import bcrypt

signup_blueprint = Blueprint('signup', __name__)

@signup_blueprint.route('/signup', methods=['POST'])
def signup():
    data = request.get_json()
    username = data.get('username')
    email = data.get('email')
    password = data.get('password')

    try:
        # Connect to DB
        conn = get_db_connection()
        cursor = conn.cursor()

        # Check if user already exists
        cursor.execute("SELECT * FROM users WHERE email = %s", (email,))
        existing_user = cursor.fetchone()
        if existing_user:
            return jsonify({"success": False, "message": "Email already registered!"})

        # Hash password
        hashed_password = bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt())

        # Insert new user
        cursor.execute(
            "INSERT INTO users (username, email, password) VALUES (%s, %s, %s)",
            (username, email, hashed_password.decode('utf-8'))
        )
        conn.commit()

        return jsonify({"success": True, "message": "Signup successful!"})

    except Exception as e:
        print("Signup error:", e)
        return jsonify({"success": False, "message": "Server error occurred!"})
    finally:
        cursor.close()
        conn.close()
