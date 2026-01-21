from flask import Blueprint, request, jsonify
import mysql.connector
from db_config import get_db_connection
import bcrypt

login_blueprint = Blueprint('login', __name__)

@login_blueprint.route('/login', methods=['POST'])
def login():
    data = request.get_json()
    email = data.get('email')
    password = data.get('password')

    try:
        conn = get_db_connection()
        cursor = conn.cursor(dictionary=True)
        cursor.execute("SELECT * FROM users WHERE email = %s", (email,))
        user = cursor.fetchone()

        if user and bcrypt.checkpw(password.encode('utf-8'), user['password'].encode('utf-8')):
            return jsonify({"success": True, "message": "Login successful"})
        else:
            return jsonify({"success": False, "message": "Invalid email or password"})

    except Exception as e:
        print("Error during login:", e)
        return jsonify({"success": False, "message": "Server error occurred"})
    finally:
        cursor.close()
        conn.close()
